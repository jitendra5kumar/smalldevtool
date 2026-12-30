import sharp from "sharp";
import { execFile } from "child_process";
import fs from "fs";
import path from "path";
import { promisify } from "util";
import { ensureTempDir, cleanupFiles } from "../utils/fileCleanup.js";
import { runHeavyJob } from "../utils/heavyJobs.js";
import { HttpError } from "../utils/httpError.js";

const execFileAsync = promisify(execFile);

function resolveBgRemoveScript(): string {
  const candidates = [
    path.join(process.cwd(), "bgremove.py"),
    path.join(process.cwd(), "apps", "api", "bgremove.py")
  ];
  for (const candidate of candidates) {
    if (fs.existsSync(candidate)) return candidate;
  }
  return candidates[0];
}

function resolvePythonBin(): string {
  if (fs.existsSync("/opt/venv/bin/python")) return "/opt/venv/bin/python";
  return process.platform === "win32" ? "python" : "python3";
}

type ParsedImageInput = {
  buffer: Buffer;
  mime: string;
};

function parseDataUrl(input: string): ParsedImageInput | null {
  const value = String(input || "").trim();
  const match = value.match(/^data:(image\/[a-zA-Z0-9.+-]+);base64,(.+)$/);

  if (!match) {
    return null;
  }

  const mime = match[1];
  const base64 = match[2];

  try {
    const buffer = Buffer.from(base64, "base64");
    if (!buffer.length) return null;
    return { buffer, mime };
  } catch {
    return null;
  }
}

function toDataUrl(buffer: Buffer, mime: string) {
  return `data:${mime};base64,${buffer.toString("base64")}`;
}

function toPositiveInt(value: unknown, fallback: number) {
  const parsed = Number(value);
  if (!Number.isFinite(parsed) || parsed <= 0) return fallback;
  return Math.floor(parsed);
}

function toByte(value: number) {
  return Math.max(0, Math.min(255, Math.round(value)));
}

function rgbToHex(r: number, g: number, b: number) {
  const toHex = (v: number) => toByte(v).toString(16).padStart(2, "0").toUpperCase();
  return `#${toHex(r)}${toHex(g)}${toHex(b)}`;
}

function rgbToHsl(r: number, g: number, b: number) {
  const rn = toByte(r) / 255;
  const gn = toByte(g) / 255;
  const bn = toByte(b) / 255;
  const max = Math.max(rn, gn, bn);
  const min = Math.min(rn, gn, bn);
  const delta = max - min;

  let h = 0;
  if (delta !== 0) {
    if (max === rn) {
      h = 60 * (((gn - bn) / delta) % 6);
    } else if (max === gn) {
      h = 60 * ((bn - rn) / delta + 2);
    } else {
      h = 60 * ((rn - gn) / delta + 4);
    }
  }

  const l = (max + min) / 2;
  const s = delta === 0 ? 0 : delta / (1 - Math.abs(2 * l - 1));

  return {
    h: Math.round((h + 360) % 360),
    s: Math.round(s * 100),
    l: Math.round(l * 100)
  };
}

async function toOptimizedPng(buffer: Buffer, targetBytes: number) {
  // Lossless first. Do not add `effort`, `quality` or `colours` here: sharp then reduces the colours.
  let output = await sharp(buffer).rotate().png({ compressionLevel: 6 }).toBuffer();

  // Too large: reduce colours step by step while keeping the dimensions identical.
  const palettePasses = [
    { quality: 90, colours: 256 },
    { quality: 70, colours: 96 },
    { quality: 40, colours: 32 }
  ];

  for (const pass of palettePasses) {
    if (output.length <= targetBytes) break;
    output = await sharp(buffer).rotate().png({ compressionLevel: 9, effort: 4, dither: 0.7, ...pass }).toBuffer();
  }

  return output;
}

/** Image size after the EXIF rotation is applied, read from the header without decoding pixels. */
async function uprightSize(buffer: Buffer) {
  const { width = 0, height = 0, orientation = 1 } = await sharp(buffer).metadata();
  return orientation >= 5 ? { width: height, height: width } : { width, height };
}

const NO_SUBJECT_EXIT_CODE = 3;
const MAX_CUTOUTS_WAITING = 6;
let cutouts = 0;
let lastCutout: Promise<unknown> = Promise.resolve();

/** The model needs about 1 GB of memory, so cut-outs run one after the other. */
async function cutoutInTurn<T>(job: () => Promise<T>): Promise<T> {
  if (cutouts >= MAX_CUTOUTS_WAITING) throw new HttpError(503, "The server is busy right now. Please try again in a minute.");
  cutouts += 1;
  const run = lastCutout.then(() => runHeavyJob(job));
  lastCutout = run.catch(() => undefined);
  try {
    return await run;
  } finally {
    cutouts -= 1;
  }
}

async function removeBackground(source: Buffer, format: "png" | "webp") {
  const tempDir = ensureTempDir();
  const stamp = `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
  const input = path.join(tempDir, `input-${stamp}.png`);
  const output = path.join(tempDir, `output-${stamp}.${format}`);

  try {
    await fs.promises.writeFile(input, source);

    const bgScript = resolveBgRemoveScript();
    const pythonBin = resolvePythonBin();
    await execFileAsync(pythonBin, [bgScript, input, output, format === "webp" ? "2400" : "1600"], {
      timeout: 60_000,
      maxBuffer: 16 * 1024 * 1024,
      // The model otherwise takes every core of the machine.
      env: { ...process.env, OMP_NUM_THREADS: process.env.OMP_NUM_THREADS || "2" }
    });

    if (!fs.existsSync(output)) {
      throw new Error("Background removal failed to produce output.");
    }

    const rawOutput = await fs.promises.readFile(output);
    if (format === "webp" && rawOutput.length <= 3_000_000) return toDataUrl(rawOutput, "image/webp");
    // Keep the Base64 JSON response safely under Vercel's 4.5 MB cap while preserving alpha.
    const optimized = rawOutput.length > 2_800_000 ? await toOptimizedPng(rawOutput, 2_600_000) : rawOutput;
    return `data:image/png;base64,${optimized.toString("base64")}`;
  } catch (err) {
    if ((err as { code?: unknown }).code === NO_SUBJECT_EXIT_CODE) {
      throw new HttpError(422, "We could not find a clear subject in this picture. Try a photo in which a person, animal or object stands out from the background.");
    }
    console.error("Background removal error:", err);
    throw new HttpError(500, "The background could not be removed. Please try again in a moment.");
  } finally {
    await cleanupFiles([input, output]);
  }
}

export const imageProcessors: Record<string, (input: Record<string, any>) => Promise<any> | any> = {
  imageCompressor: async ({ imageData = "", quality = 70 }) => {
    const parsed = parseDataUrl(String(imageData));
    if (!parsed) return "Please provide image as data URL (data:image/...;base64,...).";

    const q = Math.max(30, Math.min(95, toPositiveInt(quality, 70)));
    const output = await sharp(parsed.buffer)
      .rotate()
      .flatten({ background: "#ffffff" })
      .jpeg({ quality: q, mozjpeg: true })
      .toBuffer();
    return toDataUrl(output, "image/jpeg");
  },

  imageResizer: async ({ imageData = "", width = 800, height = 800 }) => {
    const parsed = parseDataUrl(String(imageData));
    if (!parsed) return "Please provide image as data URL (data:image/...;base64,...).";

    const w = toPositiveInt(width, 800);
    const h = toPositiveInt(height, 800);

    const output = await sharp(parsed.buffer)
      .rotate()
      .resize({ width: w, height: h, fit: "inside", withoutEnlargement: true })
      .toBuffer();

    return toDataUrl(output, parsed.mime);
  },

  imageCropper: async ({ imageData = "", x = 0, y = 0, width = 300, height = 300 }) => {
    const parsed = parseDataUrl(String(imageData));
    if (!parsed) return "Please provide image as data URL (data:image/...;base64,...).";

    const left = Math.max(0, toPositiveInt(x, 0));
    const top = Math.max(0, toPositiveInt(y, 0));
    const w = toPositiveInt(width, 300);
    const h = toPositiveInt(height, 300);

    // Apply the EXIF orientation first: the crop area was drawn on the upright image in the browser.
    const { width: imgW, height: imgH } = await uprightSize(parsed.buffer);

    const safeLeft = Math.min(left, Math.max(0, imgW - 1));
    const safeTop = Math.min(top, Math.max(0, imgH - 1));
    const safeWidth = Math.min(w, Math.max(1, imgW - safeLeft));
    const safeHeight = Math.min(h, Math.max(1, imgH - safeTop));

    const output = await sharp(parsed.buffer)
      .rotate()
      .extract({ left: safeLeft, top: safeTop, width: safeWidth, height: safeHeight })
      .toFormat(parsed.mime.includes("png") ? "png" : parsed.mime.includes("webp") ? "webp" : "jpeg", { quality: 92 })
      .toBuffer();

    return toDataUrl(output, parsed.mime);
  },

  imageColorPicker: async ({ imageData = "", x = 0, y = 0 }) => {
    const parsed = parseDataUrl(String(imageData));
    if (!parsed) return "Please provide image as data URL (data:image/...;base64,...).";

    const { width, height } = await uprightSize(parsed.buffer);
    if (!width || !height) return "Unable to read image dimensions.";

    const px = Math.max(0, Math.min(width - 1, Math.round(Number(x) || 0)));
    const py = Math.max(0, Math.min(height - 1, Math.round(Number(y) || 0)));

    const { data, info } = await sharp(parsed.buffer)
      .rotate()
      .extract({ left: px, top: py, width: 1, height: 1 })
      .toColourspace("srgb")
      .ensureAlpha()
      .raw()
      .toBuffer({ resolveWithObject: true });

    if (!data.length || info.channels < 3) {
      return "Unable to read color at selected position.";
    }

    const r = data[0];
    const g = data[1];
    const b = data[2];
    const a = info.channels >= 4 ? data[3] : 255;
    const hsl = rgbToHsl(r, g, b);

    return [
      `X: ${px}`,
      `Y: ${py}`,
      `HEX: ${rgbToHex(r, g, b)}`,
      `RGB: ${r}, ${g}, ${b}`,
      `HSL: ${hsl.h}, ${hsl.s}%, ${hsl.l}%`,
      `Alpha: ${(a / 255).toFixed(2)}`
    ].join("\n");
  },

  imageBackgroundRemover: async ({ imageData = "", format = "png" }) => {
    const parsed = parseDataUrl(String(imageData));
    if (!parsed) throw new HttpError(422, "Please upload a valid image.");

    // Reads the header only, so a broken file is refused before the model starts.
    await sharp(parsed.buffer).metadata().catch(() => {
      throw new HttpError(422, "This file could not be read as an image. Please choose a JPG, PNG or WebP photo.");
    });
    return cutoutInTurn(() => removeBackground(parsed.buffer, format === "webp" ? "webp" : "png"));
  },

  jpgToPngConverter: async ({ imageData = "" }) => {
    const parsed = parseDataUrl(String(imageData));
    if (!parsed) return "Please provide JPG image as data URL (data:image/jpeg;base64,...).";

    // Stay lossless. Colours are only reduced when the PNG would exceed the 4.5 MB response cap.
    const output = await toOptimizedPng(parsed.buffer, 3_000_000);
    return toDataUrl(output, "image/png");
  },

  pngToJpgConverter: async ({ imageData = "", quality = 90 }) => {
    const parsed = parseDataUrl(String(imageData));
    if (!parsed) return "Please provide PNG image as data URL (data:image/png;base64,...).";

    const q = Math.max(40, Math.min(95, toPositiveInt(quality, 90)));
    const output = await sharp(parsed.buffer)
      .rotate()
      .flatten({ background: "#ffffff" })
      .jpeg({ quality: q, mozjpeg: true })
      .toBuffer();
    return toDataUrl(output, "image/jpeg");
  },

  imageToBase64Converter: ({ imageData = "" }) => {
    const parsed = parseDataUrl(String(imageData));
    if (!parsed) return "Please provide image as data URL (data:image/...;base64,...).";

    return parsed.buffer.toString("base64");
  },

  base64ToImageConverter: ({ base64Text = "", mimeType = "image/png" }) => {
    const raw = String(base64Text || "").trim();
    if (!raw) return "Please provide base64 content.";

    const cleaned = raw.replace(/^data:image\/[a-zA-Z0-9.+-]+;base64,/, "");

    try {
      const buffer = Buffer.from(cleaned, "base64");
      if (!buffer.length) return "Invalid base64 input.";
      return toDataUrl(buffer, String(mimeType || "image/png"));
    } catch {
      return "Invalid base64 input.";
    }
  },

  faviconGenerator: async ({ imageData = "", size = 64 }) => {
    const parsed = parseDataUrl(String(imageData));
    if (!parsed) return "Please provide image as data URL (data:image/...;base64,...).";

    const s = Math.max(16, Math.min(256, toPositiveInt(size, 64)));
    const output = await sharp(parsed.buffer)
      .rotate()
      .resize({ width: s, height: s, fit: "cover" })
      .png()
      .toBuffer();

    return toDataUrl(output, "image/png");
  }
};
