import { parsePageRanges } from "./pageRanges";
import { textTools } from "./textTools";
import { loadImage, makeCanvas, base64ToUint8Array, parseDataUrlMeta, uint8ArrayToBase64 } from "./clientFileTools";

/** Implementations of the tools listed as browser-only in `processing.ts`. Loaded on demand. */

const text = (value: unknown) => String(value ?? "");

/* ---------------------------------- Images --------------------------------- */

function dataUrlBytes(dataUrl: string) {
  const base64 = dataUrl.slice(dataUrl.indexOf(",") + 1);
  return Math.floor((base64.length * 3) / 4) - (base64.endsWith("==") ? 2 : base64.endsWith("=") ? 1 : 0);
}

function drawScaled(source: CanvasImageSource, width: number, height: number) {
  const { canvas, ctx } = makeCanvas(width, height);
  ctx.fillStyle = "#FFFFFF";
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  ctx.imageSmoothingQuality = "high";
  ctx.drawImage(source, 0, 0, canvas.width, canvas.height);
  return canvas;
}

/** Highest JPG quality that fits in `maxBytes`, or null when even the lowest quality is too large. */
function encodeWithinLimit(canvas: HTMLCanvasElement, maxBytes: number): string | null {
  const best = canvas.toDataURL("image/jpeg", 0.95);
  if (dataUrlBytes(best) <= maxBytes) return best;

  let low = 0.3;
  let high = 0.95;
  let result: string | null = null;
  for (let i = 0; i < 7; i += 1) {
    const quality = (low + high) / 2;
    const candidate = canvas.toDataURL("image/jpeg", quality);
    if (dataUrlBytes(candidate) <= maxBytes) {
      result = candidate;
      low = quality;
    } else {
      high = quality;
    }
  }
  return result;
}

function readPositiveNumber(value: unknown, label: string, min: number, max: number) {
  const parsed = Number(value);
  if (!Number.isFinite(parsed) || parsed < min || parsed > max) {
    throw new Error(`${label} must be a number between ${min} and ${max}.`);
  }
  return parsed;
}

async function compressImageToKb(input: Record<string, unknown>) {
  // Portals differ on 1 KB = 1000 or 1024 bytes. Using 1000 satisfies both.
  const maxBytes = Math.floor(readPositiveNumber(input.targetKb, "Maximum size", 5, 10_000) * 1000);
  const img = await loadImage(text(input.imageData));

  // Very large photos are first limited to 4000 px, which also keeps phones within canvas memory limits.
  let scale = Math.min(1, 4000 / Math.max(img.naturalWidth, img.naturalHeight));
  for (let i = 0; i < 24; i += 1) {
    const canvas = drawScaled(img, Math.max(1, img.naturalWidth * scale), Math.max(1, img.naturalHeight * scale));
    const result = encodeWithinLimit(canvas, maxBytes);
    if (result) return result;
    scale *= 0.85;
  }
  throw new Error("This image could not be reduced to that size. Try a larger KB limit.");
}

/** Writes the print resolution into the JFIF header so that the file opens at the right physical size. */
function setJpegDpi(dataUrl: string, dpi: number) {
  const bytes = base64ToUint8Array(dataUrl.slice(dataUrl.indexOf(",") + 1));
  const isJfif = bytes[2] === 0xff && bytes[3] === 0xe0 && String.fromCharCode(...Array.from(bytes.subarray(6, 10))) === "JFIF";
  if (!isJfif) return dataUrl;
  bytes[13] = 1; // dots per inch
  bytes[14] = bytes[16] = dpi >> 8;
  bytes[15] = bytes[17] = dpi & 0xff;
  return `data:image/jpeg;base64,${uint8ArrayToBase64(bytes)}`;
}

/** Adds blank comment data so that a small file reaches a form's minimum size. The picture is unchanged. */
function padJpeg(dataUrl: string, minBytes: number) {
  const bytes = base64ToUint8Array(dataUrl.slice(dataUrl.indexOf(",") + 1));
  let missing = minBytes - bytes.length;
  if (missing <= 0) return dataUrl;

  const segments: number[] = [];
  while (missing > 0) {
    const payload = Math.min(65_000, Math.max(1, missing - 4));
    segments.push(0xff, 0xfe, (payload + 2) >> 8, (payload + 2) & 0xff, ...new Array<number>(payload).fill(0x20));
    missing -= payload + 4;
  }
  // Insert after the start marker and the first header segment.
  const headerEnd = 4 + (bytes[4] << 8) + bytes[5];
  const padded = new Uint8Array(bytes.length + segments.length);
  padded.set(bytes.subarray(0, headerEnd));
  padded.set(segments, headerEnd);
  padded.set(bytes.subarray(headerEnd), headerEnd + segments.length);
  return `data:image/jpeg;base64,${uint8ArrayToBase64(padded)}`;
}

const UNITS_PER_INCH: Record<string, number> = { cm: 2.54, mm: 25.4, inch: 1 };

async function photoSignatureResizer(input: Record<string, unknown>) {
  const unit = text(input.unit) || "px";
  const dpi = Math.round(input.dpi ? readPositiveNumber(input.dpi, "DPI", 72, 600) : 300);
  const toPixels = (value: unknown, label: string) => {
    const size = readPositiveNumber(value, label, 0.1, 5000);
    const pixels = Math.round(unit === "px" ? size : (size / UNITS_PER_INCH[unit]) * dpi);
    if (pixels < 10 || pixels > 5000) throw new Error(`${label} works out to ${pixels} px. Use a size between 10 and 5000 px.`);
    return pixels;
  };
  const width = toPixels(input.width, "Width");
  const height = toPixels(input.height, "Height");
  const img = await loadImage(text(input.imageData));

  const { canvas, ctx } = makeCanvas(width, height);
  ctx.fillStyle = "#FFFFFF";
  ctx.fillRect(0, 0, width, height);
  ctx.imageSmoothingQuality = "high";
  const ratios = [width / img.naturalWidth, height / img.naturalHeight];
  const scale = text(input.fit) === "add white border" ? Math.min(...ratios) : Math.max(...ratios);
  const drawWidth = img.naturalWidth * scale;
  const drawHeight = img.naturalHeight * scale;
  ctx.drawImage(img, (width - drawWidth) / 2, (height - drawHeight) / 2, drawWidth, drawHeight);

  const minKb = input.minKb ? readPositiveNumber(input.minKb, "Minimum size", 1, 10_000) : 0;
  const maxKb = input.maxKb ? readPositiveNumber(input.maxKb, "Maximum size", 5, 10_000) : 10_000;
  if (minKb * 1.024 >= maxKb) throw new Error("The minimum size must be clearly lower than the maximum size.");
  const result = encodeWithinLimit(canvas, Math.floor(maxKb * 1000));
  if (!result) {
    throw new Error(`A ${width} x ${height} px photo does not fit in ${maxKb} KB. Raise the KB limit or use smaller dimensions.`);
  }
  // 1024 bytes per KB here, so the file also passes portals that count 1 KB as 1024 bytes.
  return padJpeg(setJpegDpi(result, dpi), Math.ceil(minKb * 1024));
}

async function webpToJpg(input: Record<string, unknown>) {
  const img = await loadImage(text(input.imageData));
  if (text(input.format) === "PNG") {
    const { canvas, ctx } = makeCanvas(img.naturalWidth, img.naturalHeight);
    ctx.drawImage(img, 0, 0);
    return canvas.toDataURL("image/png");
  }
  const quality = input.quality ? readPositiveNumber(input.quality, "Quality", 40, 100) : 90;
  return drawScaled(img, img.naturalWidth, img.naturalHeight).toDataURL("image/jpeg", quality / 100);
}

/* ----------------------------------- PDF ----------------------------------- */

async function splitPdf(input: Record<string, unknown>) {
  const { PDFDocument } = await import("pdf-lib");
  const meta = parseDataUrlMeta(text(input.pdfData));
  if (!meta || !meta.mime.includes("pdf")) throw new Error("Please upload a valid PDF file.");

  let source;
  try {
    source = await PDFDocument.load(base64ToUint8Array(meta.base64));
  } catch (error) {
    const encrypted = error instanceof Error && /encrypt/i.test(error.message);
    throw new Error(
      encrypted
        ? "This PDF is password-protected. Remove the password first, then try again."
        : "This file could not be read as a PDF. It may be damaged."
    );
  }

  const total = source.getPageCount();
  const selected = parsePageRanges(text(input.pages), total);
  const keep =
    text(input.mode) === "remove these pages"
      ? source.getPageIndices().filter((index) => !selected.includes(index))
      : selected;
  if (!keep.length) throw new Error("That would remove every page. Leave at least one page in the document.");

  const output = await PDFDocument.create();
  const copied = await output.copyPages(source, keep);
  copied.forEach((page) => output.addPage(page));
  return `data:application/pdf;base64,${uint8ArrayToBase64(await output.save())}`;
}

/* ------------------------------ Text and data ------------------------------ */

function parseJson(source: string) {
  try {
    return JSON.parse(source);
  } catch (error) {
    throw new Error(`Invalid JSON: ${error instanceof Error ? error.message : "unable to parse the input"}`);
  }
}

function flattenRecord(value: unknown, prefix = "", row: Record<string, unknown> = {}) {
  if (value !== null && typeof value === "object" && !Array.isArray(value) && Object.keys(value).length) {
    for (const [key, child] of Object.entries(value)) flattenRecord(child, prefix ? `${prefix}.${key}` : key, row);
  } else {
    row[prefix || "value"] = value;
  }
  return row;
}

export function jsonToCsv(source: string, delimiterName = "comma") {
  const parsed = parseJson(source);
  const records = Array.isArray(parsed) ? parsed : [parsed];
  if (!records.length) throw new Error("The JSON array is empty, so there are no rows to convert.");

  const rows = records.map((record) => flattenRecord(record));
  const columns = Array.from(new Set(rows.flatMap((row) => Object.keys(row))));
  const delimiter = delimiterName === "semicolon" ? ";" : delimiterName === "tab" ? "\t" : ",";
  const cell = (value: unknown) => {
    if (value === null || value === undefined) return "";
    const content = typeof value === "object" ? JSON.stringify(value) : String(value);
    return /["\r\n]/.test(content) || content.includes(delimiter) ? `"${content.replace(/"/g, '""')}"` : content;
  };
  return [columns.map(cell), ...rows.map((row) => columns.map((column) => cell(row[column])))]
    .map((cells) => cells.join(delimiter))
    .join("\r\n");
}

function base64Convert(source: string, mode: string) {
  if (mode !== "decode") return uint8ArrayToBase64(new TextEncoder().encode(source));
  try {
    const normalized = source.replace(/\s+/g, "").replace(/-/g, "+").replace(/_/g, "/").replace(/=+$/, "");
    return new TextDecoder().decode(base64ToUint8Array(normalized));
  } catch {
    throw new Error("This is not valid Base64. Check for missing or extra characters.");
  }
}

function decodeUrl(source: string) {
  try {
    return decodeURIComponent(source);
  } catch {
    throw new Error("This text contains an incomplete or invalid % code. Every % must be followed by two hex digits, such as %20.");
  }
}

async function sha256(source: string) {
  const digest = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(source));
  return Array.from(new Uint8Array(digest), (byte) => byte.toString(16).padStart(2, "0")).join("");
}

function checkPasswordStrength(password: string) {
  const checks = [
    { ok: password.length >= 12, points: 30, tip: "Use at least 12 characters." },
    { ok: /[a-z]/.test(password), points: 15, tip: "Add lowercase letters.", label: "Lowercase" },
    { ok: /[A-Z]/.test(password), points: 15, tip: "Add uppercase letters.", label: "Uppercase" },
    { ok: /\d/.test(password), points: 15, tip: "Add at least one number.", label: "Number" },
    { ok: /[^A-Za-z0-9]/.test(password), points: 20, tip: "Add at least one symbol.", label: "Symbol" },
    { ok: !/\s/.test(password), points: 5, tip: "Avoid spaces, which some sites reject." }
  ];
  const score = checks.reduce((sum, check) => sum + (check.ok ? check.points : 0), 0);
  const tips = checks.filter((check) => !check.ok).map((check) => check.tip);
  return [
    `Score: ${score}/100`,
    `Strength: ${score >= 85 ? "Strong" : score >= 60 ? "Medium" : "Weak"}`,
    `Length: ${password.length} characters`,
    ...checks.filter((check) => check.label).map((check) => `Has ${check.label}: ${check.ok ? "Yes" : "No"}`),
    `Suggestions: ${tips.length ? tips.join(" ") : "Looks good."}`
  ].join("\n");
}

/* ----------------------------------- Code ---------------------------------- */

async function minifyJs(source: string) {
  if (!source.trim()) throw new Error("Paste some JavaScript first.");
  const { minify } = await import("terser");
  const options = { compress: true, mangle: true, format: { comments: /^!|@license|@preserve/ } };
  try {
    return (await minify(source, options)).code || "";
  } catch (firstError) {
    try {
      // Code with import or export only parses as a module.
      return (await minify(source, { ...options, module: true })).code || "";
    } catch {
      const { message, line, col } = firstError as { message?: string; line?: number; col?: number };
      throw new Error(`This JavaScript has a syntax error${line ? ` in line ${line}, column ${(col || 0) + 1}` : ""}: ${message || "it could not be read"}`);
    }
  }
}

const REGEX_WORKER = `onmessage = ({ data: { pattern, flags, text } }) => {
  try {
    const regex = new RegExp(pattern, flags.includes("g") ? flags : flags + "g");
    const matches = [];
    let total = 0;
    for (const match of text.matchAll(regex)) {
      total += 1;
      if (matches.length < 200) matches.push({ value: match[0], index: match.index, groups: match.slice(1) });
    }
    postMessage({ total, matches });
  } catch (error) {
    postMessage({ error: error.message });
  }
};`;

type RegexResult = {
  error?: string;
  total: number;
  matches: Array<{ value: string; index: number; groups: Array<string | undefined> }>;
};

/** Runs in a worker, because a pattern such as (a+)+$ can take practically forever and would freeze the page. */
async function testRegex(input: Record<string, unknown>) {
  const pattern = text(input.pattern);
  const flags = text(input.flags).trim();
  if (!pattern) throw new Error("Enter a pattern first.");
  const url = URL.createObjectURL(new Blob([REGEX_WORKER], { type: "text/javascript" }));
  const worker = new Worker(url);
  try {
    const result = await new Promise<RegexResult>((resolve, reject) => {
      const timer = setTimeout(
        () => reject(new Error("This pattern takes too long on this text. Avoid nested repeats such as (a+)+ and try again.")),
        2000
      );
      worker.onmessage = (event: MessageEvent<RegexResult>) => {
        clearTimeout(timer);
        resolve(event.data);
      };
      worker.onerror = () => {
        clearTimeout(timer);
        reject(new Error("The pattern could not be tested in this browser."));
      };
      worker.postMessage({ pattern, flags, text: text(input.text) });
    });
    if (result.error) throw new Error(result.error);
    // Opening brackets of capturing groups, in order. Escapes and [character classes] are skipped.
    const groupNames = Array.from(pattern.matchAll(/\\.|\[(?:\\.|[^\]\\])*\]|\((?:\?<([^>=!]+)>|(?!\?))/g))
      .filter((part) => part[0].startsWith("("))
      .map((part) => part[1]);
    const lines = result.matches.flatMap((match, index) => {
      return [
        `${index + 1}. ${match.value} (index: ${match.index})`,
        ...match.groups.map((group, position) => {
          const name = groupNames[position];
          return `   Group ${position + 1}${name ? ` (${name})` : ""}: ${group === undefined ? "no match" : group}`;
        })
      ];
    });
    return [
      `Pattern: /${pattern}/${flags}`,
      `Total Matches: ${result.total}`,
      result.total ? "Matched Values:" : "No matches found.",
      ...lines,
      ...(result.total > result.matches.length ? [`Only the first ${result.matches.length} matches are listed.`] : [])
    ].join("\n");
  } finally {
    worker.terminate();
    URL.revokeObjectURL(url);
  }
}

async function bcryptHash(input: Record<string, unknown>) {
  const source = text(input.text);
  if (!source) throw new Error("Enter some text to hash.");
  const rounds = Math.min(14, Math.max(4, Math.round(Number(input.rounds) || 10)));
  const { default: bcrypt } = await import("bcryptjs");
  return `Rounds: ${rounds}\nBcrypt Hash: ${await bcrypt.hash(source, rounds)}`;
}

async function qrCode(source: string) {
  if (!source.trim()) throw new Error("Enter a link or some text first.");
  const { toDataURL } = await import("qrcode");
  try {
    return await toDataURL(source, { width: 1024, margin: 4 });
  } catch {
    throw new Error("This text is too long for a QR code. Shorten it, or link to a page with the full text.");
  }
}

export async function runBrowserTool(slug: string, input: Record<string, unknown>): Promise<string> {
  if (textTools[slug]) return textTools[slug](input);

  switch (slug) {
    case "javascript-minifier":
      return minifyJs(text(input.text));
    case "regex-tester":
      return testRegex(input);
    case "bcrypt-generator":
      return bcryptHash(input);
    case "qr-code-generator":
      return qrCode(text(input.text));
    case "markdown-to-html-converter": {
      const { marked } = await import("marked");
      return marked.parse(text(input.markdown), { gfm: text(input.gfm) !== "no", async: false }) as string;
    }
    case "pdf-to-jpg-converter":
    case "pdf-to-png-converter": {
      const { pdfToImages } = await import("./pdfTools");
      return pdfToImages(input, slug === "pdf-to-png-converter" ? "image/png" : "image/jpeg");
    }
    case "merge-pdf": {
      const { mergePdfs } = await import("./pdfTools");
      return mergePdfs(input);
    }
    case "compress-image-to-kb":
      return compressImageToKb(input);
    case "photo-signature-resizer":
      return photoSignatureResizer(input);
    case "webp-to-jpg-converter":
      return webpToJpg(input);
    case "split-pdf":
      return splitPdf(input);
    case "json-formatter":
      return JSON.stringify(parseJson(text(input.json)), null, 2);
    case "json-to-csv-converter":
      return jsonToCsv(text(input.json), text(input.delimiter));
    case "base64-encoder-decoder":
      return base64Convert(text(input.text), text(input.mode));
    case "url-encoder":
      return encodeURIComponent(text(input.text));
    case "url-decoder":
      return decodeUrl(text(input.text));
    case "sha256-hash-generator":
      return sha256(text(input.text));
    case "password-strength-checker":
      return checkPasswordStrength(text(input.password));
    default:
      throw new Error("This tool is not available right now.");
  }
}
