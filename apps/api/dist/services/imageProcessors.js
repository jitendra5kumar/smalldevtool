import sharp from "sharp";
import { execSync } from "child_process";
import fs from "fs";
function parseDataUrl(input) {
    const value = String(input || "").trim();
    const match = value.match(/^data:(image\/[a-zA-Z0-9.+-]+);base64,(.+)$/);
    if (!match) {
        return null;
    }
    const mime = match[1];
    const base64 = match[2];
    try {
        const buffer = Buffer.from(base64, "base64");
        if (!buffer.length)
            return null;
        return { buffer, mime };
    }
    catch {
        return null;
    }
}
function toDataUrl(buffer, mime) {
    return `data:${mime};base64,${buffer.toString("base64")}`;
}
function toPositiveInt(value, fallback) {
    const parsed = Number(value);
    if (!Number.isFinite(parsed) || parsed <= 0)
        return fallback;
    return Math.floor(parsed);
}
function toByte(value) {
    return Math.max(0, Math.min(255, Math.round(value)));
}
function rgbToHex(r, g, b) {
    const toHex = (v) => toByte(v).toString(16).padStart(2, "0").toUpperCase();
    return `#${toHex(r)}${toHex(g)}${toHex(b)}`;
}
function rgbToHsl(r, g, b) {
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
        }
        else if (max === gn) {
            h = 60 * ((bn - rn) / delta + 2);
        }
        else {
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
async function toOptimizedPng(buffer, targetBytes) {
    // First pass: lossless PNG with maximum compression.
    let output = await sharp(buffer)
        .png({ compressionLevel: 9, effort: 10, adaptiveFiltering: true })
        .toBuffer();
    if (output.length <= targetBytes) {
        return output;
    }
    // Second pass: adaptive palette PNG to reduce size while keeping dimensions identical.
    const palettePasses = [
        { quality: 80, colors: 128 },
        { quality: 70, colors: 96 },
        { quality: 60, colors: 64 },
        { quality: 50, colors: 48 },
        { quality: 40, colors: 32 },
        { quality: 30, colors: 24 },
        { quality: 25, colors: 16 }
    ];
    for (const pass of palettePasses) {
        output = await sharp(buffer)
            .png({
            compressionLevel: 9,
            effort: 10,
            adaptiveFiltering: true,
            palette: true,
            quality: pass.quality,
            colours: pass.colors,
            dither: 0.7
        })
            .toBuffer();
        if (output.length <= targetBytes || output.length <= Math.round(targetBytes * 1.4)) {
            return output;
        }
    }
    return output;
}
export const imageProcessors = {
    imageCompressor: async ({ imageData = "", quality = 70 }) => {
        const parsed = parseDataUrl(String(imageData));
        if (!parsed)
            return "Please provide image as data URL (data:image/...;base64,...).";
        const q = Math.max(30, Math.min(95, toPositiveInt(quality, 70)));
        const output = await sharp(parsed.buffer).jpeg({ quality: q, mozjpeg: true }).toBuffer();
        return toDataUrl(output, "image/jpeg");
    },
    imageResizer: async ({ imageData = "", width = 800, height = 800 }) => {
        const parsed = parseDataUrl(String(imageData));
        if (!parsed)
            return "Please provide image as data URL (data:image/...;base64,...).";
        const w = toPositiveInt(width, 800);
        const h = toPositiveInt(height, 800);
        const output = await sharp(parsed.buffer)
            .resize({ width: w, height: h, fit: "inside", withoutEnlargement: true })
            .toBuffer();
        return toDataUrl(output, parsed.mime);
    },
    imageCropper: async ({ imageData = "", x = 0, y = 0, width = 300, height = 300 }) => {
        const parsed = parseDataUrl(String(imageData));
        if (!parsed)
            return "Please provide image as data URL (data:image/...;base64,...).";
        const left = Math.max(0, toPositiveInt(x, 0));
        const top = Math.max(0, toPositiveInt(y, 0));
        const w = toPositiveInt(width, 300);
        const h = toPositiveInt(height, 300);
        const metadata = await sharp(parsed.buffer).metadata();
        const imgW = metadata.width || w;
        const imgH = metadata.height || h;
        const safeLeft = Math.min(left, Math.max(0, imgW - 1));
        const safeTop = Math.min(top, Math.max(0, imgH - 1));
        const safeWidth = Math.min(w, Math.max(1, imgW - safeLeft));
        const safeHeight = Math.min(h, Math.max(1, imgH - safeTop));
        const output = await sharp(parsed.buffer)
            .extract({ left: safeLeft, top: safeTop, width: safeWidth, height: safeHeight })
            .toBuffer();
        return toDataUrl(output, parsed.mime);
    },
    imageColorPicker: async ({ imageData = "", x = 0, y = 0 }) => {
        const parsed = parseDataUrl(String(imageData));
        if (!parsed)
            return "Please provide image as data URL (data:image/...;base64,...).";
        const image = sharp(parsed.buffer).ensureAlpha();
        const metadata = await image.metadata();
        const width = metadata.width || 0;
        const height = metadata.height || 0;
        if (!width || !height)
            return "Unable to read image dimensions.";
        const px = Math.max(0, Math.min(width - 1, Math.round(Number(x) || 0)));
        const py = Math.max(0, Math.min(height - 1, Math.round(Number(y) || 0)));
        const { data, info } = await image
            .extract({ left: px, top: py, width: 1, height: 1 })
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
    imageBackgroundRemover: async ({ imageData = "" }) => {
        const parsed = parseDataUrl(String(imageData));
        if (!parsed)
            return "Invalid image";
        const input = `input_${Date.now()}.png`;
        const output = `output_${Date.now()}.png`;
        fs.writeFileSync(input, parsed.buffer);
        execSync(`python bgremove.py ${input} ${output}`);
        const result = fs.readFileSync(output);
        fs.unlinkSync(input);
        fs.unlinkSync(output);
        return `data:image/png;base64,${result.toString("base64")}`;
    },
    jpgToPngConverter: async ({ imageData = "" }) => {
        const parsed = parseDataUrl(String(imageData));
        if (!parsed)
            return "Please provide JPG image as data URL (data:image/jpeg;base64,...).";
        const sourceSize = parsed.buffer.length;
        const output = await toOptimizedPng(parsed.buffer, sourceSize);
        return toDataUrl(output, "image/png");
    },
    pngToJpgConverter: async ({ imageData = "", quality = 90 }) => {
        const parsed = parseDataUrl(String(imageData));
        if (!parsed)
            return "Please provide PNG image as data URL (data:image/png;base64,...).";
        const q = Math.max(40, Math.min(95, toPositiveInt(quality, 90)));
        const output = await sharp(parsed.buffer).jpeg({ quality: q, mozjpeg: true }).toBuffer();
        return toDataUrl(output, "image/jpeg");
    },
    imageToBase64Converter: ({ imageData = "" }) => {
        const parsed = parseDataUrl(String(imageData));
        if (!parsed)
            return "Please provide image as data URL (data:image/...;base64,...).";
        return parsed.buffer.toString("base64");
    },
    base64ToImageConverter: ({ base64Text = "", mimeType = "image/png" }) => {
        const raw = String(base64Text || "").trim();
        if (!raw)
            return "Please provide base64 content.";
        const cleaned = raw.replace(/^data:image\/[a-zA-Z0-9.+-]+;base64,/, "");
        try {
            const buffer = Buffer.from(cleaned, "base64");
            if (!buffer.length)
                return "Invalid base64 input.";
            return toDataUrl(buffer, String(mimeType || "image/png"));
        }
        catch {
            return "Invalid base64 input.";
        }
    },
    faviconGenerator: async ({ imageData = "", size = 64 }) => {
        const parsed = parseDataUrl(String(imageData));
        if (!parsed)
            return "Please provide image as data URL (data:image/...;base64,...).";
        const s = Math.max(16, Math.min(256, toPositiveInt(size, 64)));
        const output = await sharp(parsed.buffer)
            .resize({ width: s, height: s, fit: "cover" })
            .png()
            .toBuffer();
        return toDataUrl(output, "image/png");
    }
};
