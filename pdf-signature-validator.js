(() => {
  "use strict";
  // Configure only after the validation API is securely deployed.
  const API_BASE_URL = "";
  const MAX_BYTES = 20 * 1024 * 1024;
  const fileInput = document.getElementById("pdfFile");
  const passwordInput = document.getElementById("pdfPassword");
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
  function showOutcome(kind, title, message) {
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
    results.append(badge);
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

    for (const [i, signature] of signatures.entries()) {
      const card = document.createElement("article");
      card.className = "result";
      const heading = document.createElement("h3");
      heading.textContent = "Signature " + (i + 1);
      const grid = document.createElement("div");
      grid.className = "kv";
      for (const [label, value] of [
        ["Signer", signature.signer || "Not available"],
        ["Signing time", signature.signing_time || "Not established"],
        ["Time evidence", signature.signing_time_source || "Unknown"],
        ["Timestamp validation", signature.timestamp_status || "Indeterminate"],
        ["Timestamp time", signature.timestamp_time || "Not available"],
        ["Digest algorithm", signature.digest_algorithm || "Unknown"],
        ["Signature algorithm", signature.signature_algorithm || "Unknown"],
        ["Document modification policy", signature.docmdp_ok === true ? "Compliant" : signature.docmdp_ok === false ? "Not compliant" : "Undetermined"],
        ["Signature field", signature.field_name],
        ["Signature integrity", signature.cryptographic_status],
        ["Certificate trust", signature.trust_status],
        ["Revocation check", signature.revocation_status],
        ["Signed revision coverage", signature.coverage],
        ["Modification analysis", signature.modification_analysis],
        ["Final result", signature.final_status]
      ]) {
        const key = document.createElement("span");
        key.textContent = label;
        const val = document.createElement("strong");
        val.textContent = String(value || "Unknown");
        grid.append(key, val);
      }
      card.append(heading, grid);
      if (Array.isArray(signature.details) && signature.details.length) {
        const detail = document.createElement("p");
        detail.className = "detail";
        detail.textContent = signature.details.join("\n\n");
        card.append(detail);
      }
      results.append(card);
    }
  }

  fileInput.addEventListener("change", () => {
    if (passwordInput) passwordInput.value = "";
    clearDownload();
    results.replaceChildren();
    resultPanel.hidden = true;
    const file = fileInput.files?.[0];
    if (!file) {
      validateButton.disabled = true;
      uploadTitle.textContent = "Choose PDF file";
      fileMeta.textContent = "Select the digitally signed PDF you want to verify.";
      setStatus("Choose a PDF file to get started.");
      return;
    }
    if (!file.name.toLowerCase().endsWith(".pdf") || file.size === 0 || file.size > MAX_BYTES) {
      validateButton.disabled = true;
      uploadTitle.textContent = "Choose PDF file";
      fileMeta.textContent = "The selected file is not a supported PDF under 20 MB.";
      setStatus("Please choose a non-empty PDF smaller than 20 MB.", "error");
      return;
    }
    uploadTitle.textContent = file.name;
    fileMeta.textContent = (file.size / 1024 / 1024).toFixed(2) + " MB · Ready to verify";
    validateButton.disabled = false;
    setStatus("PDF selected. Press Scan & Verify when ready.");
  });

  validateButton.addEventListener("click", async () => {
    const file = fileInput.files?.[0];
    if (!file) return;
    if (!API_BASE_URL) {
      setStatus("The secure verification service is not connected yet. Your PDF was not uploaded.", "error");
      return;
    }
    validateButton.disabled = true;
    clearDownload();
    results.replaceChildren();
    resultPanel.hidden = false;
    setStatus("Scanning your PDF signature…");
    try {
      const body = new FormData();
      body.append("file", file, file.name);
      if (passwordInput?.value) body.append("password", passwordInput.value);
      // Do not retain the password in the page after copying it into the request body.
      if (passwordInput) passwordInput.value = "";
      const response = await fetch(API_BASE_URL.replace(/\/$/, "") + "/api/validate", {
        method: "POST", body, credentials: "omit", cache: "no-store"
      });
      const payload = await response.json().catch(() => ({}));
      if (!response.ok) throw new Error(payload.detail || "Verification service unavailable.");
      renderReport(payload);
      setStatus("Scan completed. Check the result below.", "success");
    } catch (error) {
      setStatus(error.message || "Could not complete verification. Please try again.", "error");
    } finally {
      if (passwordInput) passwordInput.value = "";
      validateButton.disabled = false;
    }
  });
  window.addEventListener("beforeunload", clearDownload);
})();