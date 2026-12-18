// config/uploads.js
// Shared checks for uploaded files.

export const MAX_PDF_BYTES = 5 * 1024 * 1024; // 5 MB, matches the limit shown in the UI

/**
 * Checks that an uploaded file is a real PDF within the size limit.
 * Returns { ok: true, buffer } or { ok: false, message }.
 */
export async function readPdfUpload(file, maxBytes = MAX_PDF_BYTES) {
  if (!file || typeof file === "string" || file.size === 0) {
    return { ok: false, message: "Please attach a PDF file." };
  }
  if (file.size > maxBytes) {
    return { ok: false, message: `File is too big. Max ${Math.round(maxBytes / 1024 / 1024)} MB allowed.` };
  }
  if (!file.name?.toLowerCase().endsWith(".pdf")) {
    return { ok: false, message: "Only PDF files are allowed." };
  }

  const buffer = Buffer.from(await file.arrayBuffer());
  // Every PDF starts with "%PDF-"; don't trust the browser-supplied file.type
  if (buffer.subarray(0, 5).toString("latin1") !== "%PDF-") {
    return { ok: false, message: "Only PDF files are allowed." };
  }
  return { ok: true, buffer };
}
