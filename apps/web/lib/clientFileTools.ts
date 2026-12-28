function toPositiveInt(value: unknown, fallback: number): number {
  const parsed = Number(value);
  if (!Number.isFinite(parsed) || parsed <= 0) return fallback;
  return Math.floor(parsed);
}

export function parseDataUrlMeta(input: string): { mime: string; base64: string } | null {
  const value = String(input || "").trim();
  const match = value.match(/^data:([^;]+);base64,(.+)$/s);
  if (!match) return null;
  return { mime: match[1].toLowerCase(), base64: match[2] };
}

export function base64ToUint8Array(base64: string): Uint8Array {
  const binary = atob(base64);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i += 1) {
    bytes[i] = binary.charCodeAt(i);
  }
  return bytes;
}

export function uint8ArrayToBase64(bytes: Uint8Array): string {
  const chunkSize = 0x8000;
  const chunks: string[] = [];
  for (let i = 0; i < bytes.length; i += chunkSize) {
    const slice = bytes.subarray(i, i + chunkSize);
    chunks.push(String.fromCharCode(...Array.from(slice)));
  }
  return btoa(chunks.join(""));
}

export function loadImage(dataUrl: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = () => reject(new Error("Unable to decode the selected image."));
    img.src = dataUrl;
  });
}

function rgbToHex(r: number, g: number, b: number): string {
  const toHex = (v: number) => Math.max(0, Math.min(255, Math.round(v))).toString(16).padStart(2, "0").toUpperCase();
  return `#${toHex(r)}${toHex(g)}${toHex(b)}`;
}

function rgbToHsl(r: number, g: number, b: number): { h: number; s: number; l: number } {
  const rn = r / 255;
  const gn = g / 255;
  const bn = b / 255;
  const max = Math.max(rn, gn, bn);
  const min = Math.min(rn, gn, bn);
  const delta = max - min;

  let h = 0;
  if (delta !== 0) {
    if (max === rn) h = 60 * (((gn - bn) / delta) % 6);
    else if (max === gn) h = 60 * ((bn - rn) / delta + 2);
    else h = 60 * ((rn - gn) / delta + 4);
  }

  const l = (max + min) / 2;
  const s = delta === 0 ? 0 : delta / (1 - Math.abs(2 * l - 1));
  return {
    h: Math.round((h + 360) % 360),
    s: Math.round(s * 100),
    l: Math.round(l * 100)
  };
}

export function makeCanvas(width: number, height: number): { canvas: HTMLCanvasElement; ctx: CanvasRenderingContext2D } {
  const canvas = document.createElement("canvas");
  canvas.width = Math.max(1, Math.round(width));
  canvas.height = Math.max(1, Math.round(height));
  const ctx = canvas.getContext("2d");
  if (!ctx) throw new Error("Browser canvas is unavailable.");
  return { canvas, ctx };
}

/**
 * Downscales and compresses an image payload so the JSON request body stays safely
 * under Vercel's 4.5 MB Function request limit for server-only image tools.
 */
export async function shrinkImagePayloadForApi(
  payload: Record<string, unknown>,
  maxJsonBytes = 3_200_000
): Promise<Record<string, unknown>> {
  const rawImage = typeof payload.imageData === "string" ? payload.imageData : "";
  if (!rawImage.startsWith("data:image/")) return payload;

  const img = await loadImage(rawImage);
  const steps = [
    { maxDim: 2200, quality: 0.86 },
    { maxDim: 1800, quality: 0.82 },
    { maxDim: 1440, quality: 0.78 },
    { maxDim: 1152, quality: 0.74 }
  ];

  for (const step of steps) {
    const scale = Math.min(1, step.maxDim / Math.max(img.naturalWidth, img.naturalHeight, 1));
    const width = Math.max(1, Math.round(img.naturalWidth * scale));
    const height = Math.max(1, Math.round(img.naturalHeight * scale));
    const { canvas, ctx } = makeCanvas(width, height);
    ctx.drawImage(img, 0, 0, width, height);

    // Keep alpha if PNG fits; otherwise fall back to WebP (supports alpha and compresses tightly).
    const mime = rawImage.startsWith("data:image/png") ? "image/webp" : "image/jpeg";
    const compressed = canvas.toDataURL(mime, step.quality);
    const candidate = { ...payload, imageData: compressed };
    if (JSON.stringify(candidate).length <= maxJsonBytes) {
      return candidate;
    }
  }

  const { canvas, ctx } = makeCanvas(960, Math.round((960 * img.naturalHeight) / Math.max(1, img.naturalWidth)));
  ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
  return { ...payload, imageData: canvas.toDataURL("image/jpeg", 0.7) };
}

/**
 * Executes image and PDF tools directly in the browser at full resolution, bypassing
 * the 4.5 MB serverless payload limit when working with large files.
 */
/** EXIF orientation (1-8) of a JPG, or 1 when it has none. */
function jpgOrientation(bytes: Uint8Array): number {
  const view = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength);
  let offset = 2;
  while (offset + 4 <= view.byteLength && view.getUint8(offset) === 0xff) {
    const marker = view.getUint8(offset + 1);
    if (marker === 0xda) break;
    const end = offset + 2 + view.getUint16(offset + 2);
    const tiff = offset + 10;
    if (marker === 0xe1 && end <= view.byteLength && end >= tiff + 8 && view.getUint32(offset + 4) === 0x45786966) {
      const little = view.getUint16(tiff) === 0x4949;
      const ifd = tiff + view.getUint32(tiff + 4, little);
      if (ifd + 2 > end) return 1;
      const count = view.getUint16(ifd, little);
      for (let i = 0; i < count && ifd + 14 + i * 12 <= end; i += 1) {
        const entry = ifd + 2 + i * 12;
        if (view.getUint16(entry, little) === 0x0112) return view.getUint16(entry + 8, little);
      }
    }
    offset = end;
  }
  return 1;
}

export async function runClientFileTool(slug: string, payload: Record<string, unknown>): Promise<string> {
  switch (slug) {
    case "image-compressor": {
      const dataUrl = String(payload.imageData || "");
      const img = await loadImage(dataUrl);
      const q = Math.max(30, Math.min(95, toPositiveInt(payload.quality, 70))) / 100;
      const { canvas, ctx } = makeCanvas(img.naturalWidth, img.naturalHeight);
      ctx.fillStyle = "#FFFFFF";
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      ctx.drawImage(img, 0, 0);
      return canvas.toDataURL("image/jpeg", q);
    }

    case "image-resizer": {
      const dataUrl = String(payload.imageData || "");
      const meta = parseDataUrlMeta(dataUrl);
      const img = await loadImage(dataUrl);
      const maxW = toPositiveInt(payload.width, 800);
      const maxH = toPositiveInt(payload.height, 800);
      const scale = Math.min(1, maxW / Math.max(1, img.naturalWidth), maxH / Math.max(1, img.naturalHeight));
      const targetW = Math.max(1, Math.round(img.naturalWidth * scale));
      const targetH = Math.max(1, Math.round(img.naturalHeight * scale));
      const { canvas, ctx } = makeCanvas(targetW, targetH);
      const outMime = meta?.mime === "image/png" || meta?.mime === "image/webp" ? meta.mime : "image/jpeg";
      if (outMime === "image/jpeg") {
        ctx.fillStyle = "#FFFFFF";
        ctx.fillRect(0, 0, targetW, targetH);
      }
      ctx.drawImage(img, 0, 0, targetW, targetH);
      return canvas.toDataURL(outMime, 0.92);
    }

    case "image-cropper": {
      const dataUrl = String(payload.imageData || "");
      const meta = parseDataUrlMeta(dataUrl);
      const img = await loadImage(dataUrl);
      const left = Math.max(0, Math.floor(Number(payload.x) || 0));
      const top = Math.max(0, Math.floor(Number(payload.y) || 0));
      const reqW = toPositiveInt(payload.width, 300);
      const reqH = toPositiveInt(payload.height, 300);

      const safeLeft = Math.min(left, Math.max(0, img.naturalWidth - 1));
      const safeTop = Math.min(top, Math.max(0, img.naturalHeight - 1));
      const safeWidth = Math.min(reqW, Math.max(1, img.naturalWidth - safeLeft));
      const safeHeight = Math.min(reqH, Math.max(1, img.naturalHeight - safeTop));

      const { canvas, ctx } = makeCanvas(safeWidth, safeHeight);
      const outMime = meta?.mime === "image/png" || meta?.mime === "image/webp" ? meta.mime : "image/jpeg";
      if (outMime === "image/jpeg") {
        ctx.fillStyle = "#FFFFFF";
        ctx.fillRect(0, 0, safeWidth, safeHeight);
      }
      ctx.drawImage(img, safeLeft, safeTop, safeWidth, safeHeight, 0, 0, safeWidth, safeHeight);
      return canvas.toDataURL(outMime, 0.92);
    }

    case "jpg-to-png-converter": {
      const dataUrl = String(payload.imageData || "");
      const img = await loadImage(dataUrl);
      const { canvas, ctx } = makeCanvas(img.naturalWidth, img.naturalHeight);
      ctx.drawImage(img, 0, 0);
      return canvas.toDataURL("image/png");
    }

    case "png-to-jpg-converter": {
      const dataUrl = String(payload.imageData || "");
      const img = await loadImage(dataUrl);
      const q = Math.max(40, Math.min(95, toPositiveInt(payload.quality, 90))) / 100;
      const { canvas, ctx } = makeCanvas(img.naturalWidth, img.naturalHeight);
      ctx.fillStyle = "#FFFFFF";
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      ctx.drawImage(img, 0, 0);
      return canvas.toDataURL("image/jpeg", q);
    }

    case "image-to-base64-converter": {
      const meta = parseDataUrlMeta(String(payload.imageData || ""));
      if (!meta) throw new Error("Please upload a valid image file.");
      return meta.base64;
    }

    case "base64-to-image-converter": {
      const raw = String(payload.base64Text || "").trim();
      if (!raw) throw new Error("Please provide base64 content.");
      const cleaned = raw.replace(/^data:image\/[a-zA-Z0-9.+-]+;base64,/, "");
      try {
        atob(cleaned);
      } catch {
        throw new Error("Invalid base64 input.");
      }
      const mimeType = String(payload.mimeType || "image/png");
      return `data:${mimeType};base64,${cleaned}`;
    }

    case "favicon-generator": {
      const dataUrl = String(payload.imageData || "");
      const img = await loadImage(dataUrl);
      const size = Math.max(16, Math.min(256, toPositiveInt(payload.size, 64)));
      const { canvas, ctx } = makeCanvas(size, size);
      const side = Math.min(img.naturalWidth, img.naturalHeight);
      const sx = Math.round((img.naturalWidth - side) / 2);
      const sy = Math.round((img.naturalHeight - side) / 2);
      ctx.drawImage(img, sx, sy, side, side, 0, 0, size, size);
      return canvas.toDataURL("image/png");
    }

    case "image-color-picker": {
      const dataUrl = String(payload.imageData || "");
      const img = await loadImage(dataUrl);
      const { canvas, ctx } = makeCanvas(img.naturalWidth, img.naturalHeight);
      ctx.drawImage(img, 0, 0);
      const px = Math.max(0, Math.min(canvas.width - 1, Math.round(Number(payload.x) || 0)));
      const py = Math.max(0, Math.min(canvas.height - 1, Math.round(Number(payload.y) || 0)));
      const pixel = ctx.getImageData(px, py, 1, 1).data;
      const r = pixel[0] || 0;
      const g = pixel[1] || 0;
      const b = pixel[2] || 0;
      const a = pixel[3] ?? 255;
      const hsl = rgbToHsl(r, g, b);
      return [
        `X: ${px}`,
        `Y: ${py}`,
        `HEX: ${rgbToHex(r, g, b)}`,
        `RGB: ${r}, ${g}, ${b}`,
        `HSL: ${hsl.h}, ${hsl.s}%, ${hsl.l}%`,
        `Alpha: ${(a / 255).toFixed(2)}`
      ].join("\n");
    }

    case "jpg-to-pdf-converter": {
      const { PDFDocument } = await import("pdf-lib");
      const rawImageData = String(payload.imageData || "").trim();
      let dataUrls = [rawImageData];
      if (rawImageData.startsWith("[")) {
        const parsed = JSON.parse(rawImageData);
        if (Array.isArray(parsed)) dataUrls = parsed.map((item) => String(item || ""));
      }

      const pdfDoc = await PDFDocument.create();
      for (const item of dataUrls) {
        let workUrl = item;
        let meta = parseDataUrlMeta(workUrl);
        if (!meta || !meta.mime.startsWith("image/")) continue;

        const isJpg = meta.mime.includes("jpeg") || meta.mime.includes("jpg");
        // Redraw other formats, and phone photos whose EXIF rotation PDF viewers would ignore.
        if (isJpg ? jpgOrientation(base64ToUint8Array(meta.base64)) > 1 : !meta.mime.includes("png")) {
          const img = await loadImage(workUrl);
          const { canvas, ctx } = makeCanvas(img.naturalWidth, img.naturalHeight);
          ctx.fillStyle = "#FFFFFF";
          ctx.fillRect(0, 0, canvas.width, canvas.height);
          ctx.drawImage(img, 0, 0);
          workUrl = canvas.toDataURL("image/jpeg", 0.92);
          meta = parseDataUrlMeta(workUrl);
          if (!meta) continue;
        }

        const bytes = base64ToUint8Array(meta.base64);
        const embedded = meta.mime.includes("png") ? await pdfDoc.embedPng(bytes) : await pdfDoc.embedJpg(bytes);
        const { width, height } = embedded.scale(1);
        const page = pdfDoc.addPage([width, height]);
        page.drawImage(embedded, { x: 0, y: 0, width, height });
      }

      const pdfBytes = await pdfDoc.save();
      return `data:application/pdf;base64,${uint8ArrayToBase64(pdfBytes)}`;
    }

    case "merge-pdf": {
      const { PDFDocument } = await import("pdf-lib");
      const candidates = [payload.pdfDataOne, payload.pdfDataTwo, payload.pdfDataThree]
        .map((item) => String(item || "").trim())
        .filter(Boolean);
      if (candidates.length < 2) throw new Error("Please upload at least 2 PDF files.");

      const mergedDoc = await PDFDocument.create();
      for (const item of candidates) {
        const meta = parseDataUrlMeta(item);
        if (!meta || !meta.mime.includes("pdf")) throw new Error("Please upload valid PDF files only.");
        const sourceDoc = await PDFDocument.load(base64ToUint8Array(meta.base64), { ignoreEncryption: true });
        const pages = await mergedDoc.copyPages(sourceDoc, sourceDoc.getPageIndices());
        pages.forEach((page) => mergedDoc.addPage(page));
      }

      const pdfBytes = await mergedDoc.save();
      return `data:application/pdf;base64,${uint8ArrayToBase64(pdfBytes)}`;
    }

    default:
      throw new Error(`Client-side processor not available for ${slug}`);
  }
}
