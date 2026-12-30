import { base64ToUint8Array, makeCanvas, parseDataUrlMeta, uint8ArrayToBase64 } from "./clientFileTools";
import { parsePageRanges } from "./pageRanges";

/** PDF tools that run in the browser. Loaded on demand. */

const toDataUrl = (mime: string, bytes: Uint8Array) => `data:${mime};base64,${uint8ArrayToBase64(bytes)}`;

function pdfBytes(dataUrl: unknown) {
  const meta = parseDataUrlMeta(String(dataUrl || ""));
  if (!meta || !meta.mime.includes("pdf")) throw new Error("Please upload a valid PDF file.");
  return base64ToUint8Array(meta.base64);
}

function readableError(error: unknown, name = "This PDF") {
  const message = error instanceof Error ? `${error.name} ${error.message}` : "";
  return new Error(
    /password|encrypt/i.test(message)
      ? `${name} is password-protected. Remove the password first, then try again.`
      : `${name} could not be read. The file may be damaged.`
  );
}

export async function mergePdfs(input: Record<string, unknown>) {
  const { PDFDocument } = await import("pdf-lib");
  const files: string[] = JSON.parse(String(input.pdfFiles || "[]"));
  if (files.length < 2) throw new Error("Add at least two PDF files.");

  const merged = await PDFDocument.create();
  for (let index = 0; index < files.length; index += 1) {
    const bytes = pdfBytes(files[index]);
    try {
      const source = await PDFDocument.load(bytes);
      const pages = await merged.copyPages(source, source.getPageIndices());
      pages.forEach((page) => merged.addPage(page));
    } catch (error) {
      throw readableError(error, `File ${index + 1}`);
    }
  }
  return toDataUrl("application/pdf", await merged.save());
}

/** Safari on iPhone refuses canvases above about 16.7 million pixels. */
const MAX_PIXELS = 16_000_000;
const MAX_PAGES = 100;

/** One page gives an image. Several pages give a ZIP file with one image per page. */
export async function pdfToImages(input: Record<string, unknown>, mime: "image/jpeg" | "image/png") {
  const pdfjs = await import("pdfjs-dist");
  pdfjs.GlobalWorkerOptions.workerSrc = new URL("pdfjs-dist/build/pdf.worker.min.js", import.meta.url).toString();
  // Eval stays off: a PDF must never run code (CVE-2024-4367).
  const doc = await pdfjs.getDocument({ data: pdfBytes(input.pdfData), isEvalSupported: false }).promise.catch((error: unknown) => {
    throw readableError(error);
  });

  try {
    const selection = String(input.pages || "").trim();
    const pages = selection && selection.toLowerCase() !== "all"
      ? parsePageRanges(selection, doc.numPages)
      : Array.from({ length: doc.numPages }, (_, index) => index);
    if (pages.length > MAX_PAGES) {
      throw new Error(`This PDF has ${doc.numPages} pages. Convert up to ${MAX_PAGES} at a time, for example 1-${MAX_PAGES}.`);
    }
    const dpi = Number.parseInt(String(input.dpi || "150"), 10) || 150;
    const extension = mime === "image/png" ? "png" : "jpg";
    const digits = String(doc.numPages).length;
    const images: Record<string, Uint8Array> = {};
    let single = "";

    for (const index of pages) {
      const page = await doc.getPage(index + 1);
      const base = page.getViewport({ scale: 1 });
      const scale = Math.min(dpi / 72, Math.sqrt(MAX_PIXELS / (base.width * base.height)));
      const viewport = page.getViewport({ scale });
      const { canvas, ctx } = makeCanvas(viewport.width, viewport.height);
      await page.render({ canvasContext: ctx, viewport, background: "#FFFFFF" }).promise;
      const dataUrl = canvas.toDataURL(mime, 0.92);
      // Phones keep the memory of a canvas until it is made small.
      canvas.width = canvas.height = 1;
      page.cleanup();
      if (pages.length === 1) single = dataUrl;
      else images[`page-${String(index + 1).padStart(digits, "0")}.${extension}`] = base64ToUint8Array(dataUrl.slice(dataUrl.indexOf(",") + 1));
    }
    if (single) return single;

    const { zipSync } = await import("fflate");
    // Images are compressed already, so the ZIP only bundles them.
    return toDataUrl("application/zip", zipSync(images, { level: 0 }));
  } finally {
    void doc.destroy();
  }
}
