(() => {
  "use strict";
  // Configure only after the validation API is securely deployed.
  const API_BASE_URL = "https://infojano-pdf-validator.onrender.com";
  const MAX_BYTES = 20 * 1024 * 1024;
  const MAX_FILES = 50;
  const MAX_BATCH_BYTES = 100 * 1024 * 1024;
  const fileInput = document.getElementById("pdfFile");
  const passwordInput = document.getElementById("pdfPassword");
  const singlePasswordGroup = document.getElementById("singlePasswordGroup");
  const fileQueue = document.getElementById("fileQueue");
  const uploadZone = fileInput.closest(".upload");
  const validateButton = document.getElementById("validateBtn");
  const downloadButton = document.getElementById("downloadBtn");
  const status = document.getElementById("status");
  const results = document.getElementById("results");
  const resultPanel = document.getElementById("resultPanel");
  const uploadTitle = document.getElementById("uploadTitle");
  const fileMeta = document.getElementById("fileMeta");
  let verifiedPdfUrl = null;

  function setStatus(message, type = "") {
    status.textContent = message;
    status.className = "status" + (type ? " " + type : "");
  }

  function clearDownload() {
    if (verifiedPdfUrl) URL.revokeObjectURL(verifiedPdfUrl);
    verifiedPdfUrl = null;
    downloadButton.hidden = true;
    downloadButton.onclick = null;
  }

  function makeOutcome(kind, title, message) {
    const badge = document.createElement("div");
    badge.className = "result-badge " + kind;
    const icon = document.createElement("span");
    icon.className = "result-icon";
    icon.textContent = kind === "valid" ? "✓" : kind === "invalid" ? "✕" : "!";
    const copy = document.createElement("div");
    const heading = document.createElement("div");
    heading.textContent = title;
    const detail = document.createElement("div");
    detail.className = "result-summary";
    detail.textContent = message;
    copy.append(heading, detail);
    badge.append(icon, copy);
    return badge;
  }

  function showOutcome(kind, title, message) {
    results.append(makeOutcome(kind, title, message));
  }

  function selectedFiles() {
    return Array.from(fileInput.files || []);
  }

  function renderQueue(files) {
    fileQueue.replaceChildren();
    singlePasswordGroup.hidden = files.length !== 1;
    files.forEach((file, index) => {
      const item = document.createElement("div");
      item.className = "queue-item";
      const info = document.createElement("div");
      const name = document.createElement("strong");
      name.textContent = file.name;
      const meta = document.createElement("small");
      meta.textContent = (file.size / 1024 / 1024).toFixed(2) + " MB · File " + (index + 1);
      info.append(name, meta);
      item.append(info);
      if (files.length > 1) {
        const password = document.createElement("input");
        password.type = "password";
        password.autocomplete = "off";
        password.placeholder = "Password (if protected)";
        password.setAttribute("aria-label", "Password for " + file.name);
        password.dataset.filePassword = String(index);
        item.append(password);
      }
      fileQueue.append(item);
    });
  }

  function validateSelection(files) {
    const errors = [];
    const totalBytes = files.reduce((sum, file) => sum + file.size, 0);
    if (files.length > MAX_FILES) errors.push("Choose no more than " + MAX_FILES + " PDF files.");
    if (totalBytes > MAX_BATCH_BYTES) errors.push("The combined file size must be 100 MB or less.");
    for (const file of files) {
      if (!file.name.toLowerCase().endsWith(".pdf") || file.type && !["application/pdf", "application/octet-stream"].includes(file.type)) {
        errors.push(file.name + " is not a supported PDF.");
      } else if (!file.size) {
        errors.push(file.name + " is empty.");
      } else if (file.size > MAX_BYTES) {
        errors.push(file.name + " exceeds the 20 MB per-file limit.");
      }
    }
    return errors;
  }

  function appendSignatureDetails(container, signature, index) {
    const card = document.createElement("article");
    card.className = "result";
    const heading = document.createElement("h4");
    heading.textContent = "Signature " + (index + 1);
    const grid = document.createElement("div");
    grid.className = "kv";
    for (const [label, value] of [
      ["Signer", signature.signer || "Not available"],
      ["Signing time", signature.signing_time || "Not established"],
      ["Time evidence", signature.signing_time_source || "Unknown"],
      ["Timestamp validation", signature.timestamp_status || "Indeterminate"],
      ["Digest algorithm", signature.digest_algorithm || "Unknown"],
      ["Signature algorithm", signature.signature_algorithm || "Unknown"],
      ["Document modification policy", signature.docmdp_ok === true ? "Compliant" : signature.docmdp_ok === false ? "Not compliant" : "Undetermined"],
      ["Signature integrity", signature.cryptographic_status || "Unknown"],
      ["Signed-content digest", signature.content_integrity_status || "Not separately reported"],
      ["CMS signature value", signature.cms_signature_status || "Not separately reported"],
      ["Certificate trust", signature.trust_status || "Unknown"],
      ["Revocation check", signature.revocation_status || "Unknown"],
      ["Signed revision coverage", signature.coverage || "Unknown"],
      ["Modification analysis", signature.modification_analysis || "Unknown"],
      ["Final result", signature.final_status || "Indeterminate"]
    ]) {
      const key = document.createElement("span");
      key.textContent = label;
      const val = document.createElement("strong");
      val.textContent = String(value);
      grid.append(key, val);
    }
    card.append(heading, grid);
    if (Array.isArray(signature.details) && signature.details.length) {
      const detail = document.createElement("p");
      detail.className = "detail";
      detail.textContent = signature.details.join("\n\n");
      card.append(detail);
    }
    container.append(card);
  }

  function renderReport(report) {
    results.replaceChildren();
    resultPanel.hidden = false;
    clearDownload();
    const signatures = Array.isArray(report?.signatures) ? report.signatures : [];
    if (!signatures.length) {
      showOutcome("pending", "No digital signature found", "This PDF does not contain an embedded digital signature.");
      return;
    }
    const allValid = report.document_status === "signatures_found" && signatures.every(s =>
      s.final_status === "valid" &&
      s.cryptographic_status === "passed" &&
      s.trust_status === "trusted" &&
      s.revocation_status === "good" && s.timestamp_status !== "invalid" && s.docmdp_ok !== false
    );
    const anyInvalid = signatures.some(s =>
      s.final_status === "invalid" ||
      s.cryptographic_status === "failed" ||
      s.trust_status === "untrusted" ||
      s.revocation_status === "revoked" || s.timestamp_status === "invalid" || s.docmdp_ok === false
    );
    if (allValid) {
      showOutcome("valid", "Signature verified", "All required checks passed for every embedded signature.");
      if (typeof report.verified_pdf_base64 === "string" && report.verified_pdf_base64.length) {
        const binary = atob(report.verified_pdf_base64);
        const bytes = new Uint8Array(binary.length);
        for (let i = 0; i < binary.length; i++) bytes[i] = binary.charCodeAt(i);
        verifiedPdfUrl = URL.createObjectURL(new Blob([bytes], { type: "application/pdf" }));
        downloadButton.hidden = false;
        downloadButton.onclick = () => {
          const a = document.createElement("a");
          a.href = verifiedPdfUrl;
          a.download = "verified-" + (fileInput.files?.[0]?.name || "document.pdf").replace(/[^a-zA-Z0-9._-]/g, "_");
          document.body.append(a);
          a.click();
          a.remove();
        };
      } else {
        const note = document.createElement("p");
        note.className = "sub";
        note.textContent = "Verification passed, but the verified PDF download is not available from the service yet.";
        results.append(note);
      }
    } else if (anyInvalid) {
      showOutcome("invalid", "Signature check failed", "One or more required signature checks failed. Do not rely on this document as verified.");
    } else {
      showOutcome("pending", "Could not fully verify", "Some checks are incomplete or unknown. This PDF has not been marked valid.");
    }
    signatures.forEach((signature, index) => appendSignatureDetails(results, signature, index));
  }

  function renderBatchReport(payload) {
    results.replaceChildren();
    resultPanel.hidden = false;
    clearDownload();
    const items = Array.isArray(payload?.results) ? payload.results : [];
    const completed = items.filter(item => item.outcome === "completed").length;
    const rejected = items.filter(item => item.outcome === "rejected").length;
    const failed = items.filter(item => item.outcome === "error").length;
    showOutcome("pending", "Batch check finished", completed + " processed · " + rejected + " rejected · " + failed + " could not be checked. Review every file below.");
    for (const item of items) {
      const card = document.createElement("article");
      card.className = "result";
      const heading = document.createElement("h3");
      heading.textContent = item.filename || "PDF file";
      card.append(heading);
      if (item.outcome !== "completed" || !item.report) {
        const message = document.createElement("p");
        message.className = "detail";
        message.textContent = item.error || "This file could not be checked.";
        card.append(message);
        results.append(card);
        continue;
      }
      const report = item.report;
      const signatures = Array.isArray(report.signatures) ? report.signatures : [];
      if (!signatures.length) {
        card.append(makeOutcome("pending", "No digital signature found", "This PDF does not contain an embedded digital signature."));
      } else {
        const allValid = signatures.every(s =>
          s.final_status === "valid" && s.cryptographic_status === "passed" &&
          s.trust_status === "trusted" && s.revocation_status === "good" &&
          s.timestamp_status !== "invalid" && s.docmdp_ok !== false
        );
        const anyInvalid = signatures.some(s =>
          s.final_status === "invalid" || s.cryptographic_status === "failed" ||
          s.trust_status === "untrusted" || s.revocation_status === "revoked" ||
          s.timestamp_status === "invalid" || s.docmdp_ok === false
        );
        card.append(makeOutcome(allValid ? "valid" : anyInvalid ? "invalid" : "pending",
          allValid ? "Signature verified" : anyInvalid ? "Signature check failed" : "Could not fully verify",
          allValid ? "All required checks passed for every signature in this file." :
            anyInvalid ? "At least one required check failed." : "One or more required checks remain unknown."));
        signatures.forEach((signature, index) => appendSignatureDetails(card, signature, index));
      }
      if (report.notice) {
        const notice = document.createElement("p");
        notice.className = "sub";
        notice.textContent = report.notice;
        card.append(notice);
      }
      results.append(card);
    }
    if (payload?.notice) {
      const notice = document.createElement("p");
      notice.className = "sub";
      notice.textContent = payload.notice;
      results.append(notice);
    }
    addBatchExportButtons(payload);
  }

  function addBatchExportButtons(payload) {
    const actions = document.createElement("div");
    actions.className = "actions";
    const jsonButton = document.createElement("button");
    jsonButton.className = "btn";
    jsonButton.type = "button";
    jsonButton.textContent = "Export JSON";
    jsonButton.addEventListener("click", () => downloadText(
      "infojano-signature-report.json",
      JSON.stringify(payload, null, 2),
      "application/json"
    ));
    const csvButton = document.createElement("button");
    csvButton.className = "btn";
    csvButton.type = "button";
    csvButton.textContent = "Export CSV";
    csvButton.addEventListener("click", () => {
      const rows = [["filename", "outcome", "signature_count", "signer", "final_status", "cryptographic_status", "trust_status", "revocation_status"]];
      for (const item of payload.results || []) {
        const signatures = item.report?.signatures || [];
        if (!signatures.length) rows.push([item.filename, item.outcome, 0, "", "", "", "", ""]);
        for (const signature of signatures) rows.push([
          item.filename, item.outcome, signatures.length, signature.signer,
          signature.final_status, signature.cryptographic_status,
          signature.trust_status, signature.revocation_status
        ]);
      }
      const csv = rows.map(row => row.map(csvCell).join(",")).join("\r\n");
      downloadText("infojano-signature-report.csv", csv, "text/csv;charset=utf-8");
    });
    actions.append(jsonButton, csvButton);
    results.append(actions);
  }

  function csvCell(value) {
    let text = String(value ?? "");
    if (/^[=+\-@\t\r]/.test(text)) text = "'" + text;
    return '"' + text.replace(/"/g, '""') + '"';
  }

  function downloadText(filename, content, type) {
    const url = URL.createObjectURL(new Blob([content], { type }));
    const anchor = document.createElement("a");
    anchor.href = url;
    anchor.download = filename;
    document.body.append(anchor);
    anchor.click();
    anchor.remove();
    URL.revokeObjectURL(url);
  }

  fileInput.addEventListener("change", () => {
    if (passwordInput) passwordInput.value = "";
    clearDownload();
    results.replaceChildren();
    resultPanel.hidden = true;
    const files = selectedFiles();
    renderQueue(files);
    if (!files.length) {
      validateButton.disabled = true;
      uploadTitle.textContent = "Choose PDF file";
      fileMeta.textContent = "Select one PDF or a batch of signed PDFs to verify.";
      setStatus("Choose a PDF file to get started.");
      return;
    }
    const errors = validateSelection(files);
    const totalBytes = files.reduce((sum, file) => sum + file.size, 0);
    uploadTitle.textContent = files.length === 1 ? files[0].name : files.length + " PDF files selected";
    fileMeta.textContent = (totalBytes / 1024 / 1024).toFixed(2) + " MB total · " + files.length + " of " + MAX_FILES + " files";
    validateButton.disabled = errors.length > 0;
    if (errors.length) {
      setStatus(errors.join(" "), "error");
    } else if (files.length > 1) {
      setStatus("Files are ready. Add a password beside each protected PDF, then press Scan & Verify.");
    } else {
      setStatus("PDF selected. Press Scan & Verify when ready.");
    }
  });

  uploadZone.addEventListener("dragover", event => {
    event.preventDefault();
    uploadZone.classList.add("file-picked");
  });
  uploadZone.addEventListener("dragleave", () => uploadZone.classList.remove("file-picked"));
  uploadZone.addEventListener("drop", event => {
    event.preventDefault();
    uploadZone.classList.remove("file-picked");
    if (event.dataTransfer?.files?.length) {
      const transfer = new DataTransfer();
      Array.from(event.dataTransfer.files).forEach(file => transfer.items.add(file));
      fileInput.files = transfer.files;
      fileInput.dispatchEvent(new Event("change", { bubbles: true }));
    }
  });
  window.addEventListener("paste", event => {
    const files = Array.from(event.clipboardData?.files || []).filter(file => file.name.toLowerCase().endsWith(".pdf"));
    if (!files.length) return;
    const transfer = new DataTransfer();
    files.forEach(file => transfer.items.add(file));
    fileInput.files = transfer.files;
    fileInput.dispatchEvent(new Event("change", { bubbles: true }));
  });

  validateButton.addEventListener("click", async () => {
    const files = selectedFiles();
    if (!files.length) return;
    const errors = validateSelection(files);
    if (errors.length) {
      setStatus(errors.join(" "), "error");
      return;
    }
    if (!API_BASE_URL) {
      setStatus("The secure verification service is not connected yet. Your PDF was not uploaded.", "error");
      return;
    }
    validateButton.disabled = true;
    clearDownload();
    results.replaceChildren();
    resultPanel.hidden = false;
    setStatus(files.length > 1 ? "Checking your PDFs one by one…" : "Scanning your PDF signature…");
    try {
      const body = new FormData();
      let endpoint = "/api/validate";
      if (files.length === 1) {
        body.append("file", files[0], files[0].name);
        if (passwordInput?.value) body.append("password", passwordInput.value);
      } else {
        endpoint = "/api/validate/batch";
        files.forEach(file => body.append("files", file, file.name));
        fileQueue.querySelectorAll("[data-file-password]").forEach(input => body.append("passwords", input.value || ""));
      }
      if (passwordInput) passwordInput.value = "";
      fileQueue.querySelectorAll("[data-file-password]").forEach(input => { input.value = ""; });
      const response = await fetch(API_BASE_URL.replace(/\/$/, "") + endpoint, {
        method: "POST", body, credentials: "omit", cache: "no-store"
      });
      const payload = await response.json().catch(() => ({}));
      if (!response.ok) throw new Error(payload.detail || "Verification service unavailable.");
      if (files.length === 1) renderReport(payload);
      else renderBatchReport(payload);
      setStatus("Scan completed. Review each result below.", "success");
    } catch (error) {
      setStatus(error.message || "Could not complete verification. Please try again.", "error");
    } finally {
      if (passwordInput) passwordInput.value = "";
      fileQueue.querySelectorAll("[data-file-password]").forEach(input => { input.value = ""; });
      validateButton.disabled = false;
    }
  });

  window.addEventListener("beforeunload", clearDownload);
})();