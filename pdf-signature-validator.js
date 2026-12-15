(() => {
  "use strict";

  // Intentionally blank until a separately hosted API has been approved and deployed.
  // Set this to the exact HTTPS API origin only after production security review.
  const API_BASE_URL = "";

  const fileInput = document.getElementById("pdfFile");
  const validateButton = document.getElementById("validateBtn");
  const status = document.getElementById("status");
  const results = document.getElementById("results");
  const MAX_BYTES = 20 * 1024 * 1024;

  function setStatus(message, type = "") {
    status.textContent = message;
    status.className = "status" + (type ? " " + type : "");
  }

  function renderReport(report) {
    results.replaceChildren();
    if (!report || !Array.isArray(report.signatures) || report.signatures.length === 0) {
      const p = document.createElement("p");
      p.textContent = report?.notice || "No embedded digital signatures were found.";
      results.append(p);
      return;
    }

    for (const signature of report.signatures) {
      const card = document.createElement("article");
      card.className = "result";
      const heading = document.createElement("h3");
      heading.textContent = "Signature " + String(signature.index);
      card.append(heading);

      const grid = document.createElement("div");
      grid.className = "kv";
      const fields = [
        ["Signer", signature.signer || "Not available"],
        ["Signature field", signature.field_name || "Not available"],
        ["Cryptographic check", signature.cryptographic_status],
        ["Certificate trust", signature.trust_status],
        ["Revocation", signature.revocation_status],
        ["Final status", signature.final_status]
      ];
      for (const [label, value] of fields) {
        const key = document.createElement("span");
        key.textContent = label;
        const val = document.createElement("strong");
        val.textContent = String(value || "Unknown");
        grid.append(key, val);
      }
      card.append(grid);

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
    const file = fileInput.files?.[0];
    results.replaceChildren();
    if (!file) {
      validateButton.disabled = true;
      setStatus("Choose a PDF file to continue.");
      return;
    }
    if (!file.name.toLowerCase().endsWith(".pdf") || file.size > MAX_BYTES || file.size === 0) {
      validateButton.disabled = true;
      setStatus("Choose a non-empty PDF smaller than 20 MB.", "error");
      return;
    }
    validateButton.disabled = false;
    setStatus("Selected: " + file.name + ". Ready for inspection.");
  });

  validateButton.addEventListener("click", async () => {
    const file = fileInput.files?.[0];
    if (!file || !API_BASE_URL) {
      setStatus("The secure validation API has not been deployed or configured yet. No file was uploaded.", "error");
      return;
    }
    validateButton.disabled = true;
    setStatus("Uploading securely for temporary validation…");
    results.replaceChildren();
    try {
      const body = new FormData();
      body.append("file", file, file.name);
      const response = await fetch(API_BASE_URL.replace(/\/$/, "") + "/api/validate", {
        method: "POST",
        body,
        credentials: "omit",
        cache: "no-store"
      });
      const payload = await response.json().catch(() => ({}));
      if (!response.ok) throw new Error(payload.detail || "Validation service unavailable.");
      renderReport(payload);
      setStatus(payload.notice || "Inspection completed. Review each check before relying on the result.", "success");
    } catch (error) {
      setStatus(error.message || "Could not contact the validation service.", "error");
    } finally {
      validateButton.disabled = false;
    }
  });
})();
