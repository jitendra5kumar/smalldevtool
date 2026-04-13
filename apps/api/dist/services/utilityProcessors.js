import { env } from "../config/env.js";
import { createHash } from "node:crypto";
import * as dns from "node:dns/promises";
import tls from "node:tls";
import bcrypt from "bcryptjs";
import { PDFDocument, StandardFonts } from "pdf-lib";
import { PDFParse } from "pdf-parse";
import { Document, Packer, Paragraph } from "docx";
import { marked } from "marked";
import sharp from "sharp";
import fs from "fs";
import path from "path";
import { exec } from "child_process";
import { promisify } from "util";
const sofficePath = "C:\\Program Files\\LibreOffice\\program\\soffice.exe";
const execAsync = promisify(exec);
function safeDecodeURIComponent(input) {
    try {
        return decodeURIComponent(input);
    }
    catch {
        return "Invalid encoded URL string. Please verify encoding format.";
    }
}
function minifyHtml(input) {
    return input
        .replace(/>\s+</g, "><")
        .replace(/\s{2,}/g, " ")
        .replace(/\n|\r|\t/g, "")
        .trim();
}
function minifyCss(input) {
    return input
        .replace(/\/\*[\s\S]*?\*\//g, "")
        .replace(/\s*([{}:;,>])\s*/g, "$1")
        .replace(/;}/g, "}")
        .replace(/\s{2,}/g, " ")
        .trim();
}
function minifyJs(input) {
    return input
        .replace(/\/\*[\s\S]*?\*\//g, "")
        .replace(/(^|\s+)\/\/.*$/gm, "")
        .replace(/\s*([{}();,:+\-*/=<>&|!])\s*/g, "$1")
        .replace(/\s{2,}/g, " ")
        .trim();
}
function randomFrom(items) {
    return items[Math.floor(Math.random() * items.length)];
}
function toSlugText(input) {
    return input
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "")
        .trim();
}
function capitalize(input) {
    return input.charAt(0).toUpperCase() + input.slice(1);
}
function clip(n, min, max) {
    return Math.min(max, Math.max(min, n));
}
function sanitizeHandle(input) {
    return input
        .toLowerCase()
        .replace(/[^a-z0-9_.]/g, "")
        .replace(/[_\.]{2,}/g, "_")
        .replace(/^[_\.]+|[_\.]+$/g, "");
}
function asNumber(value, fallback = 0) {
    const n = Number(value);
    return Number.isFinite(n) ? n : fallback;
}
function parseIsoDate(input) {
    const text = String(input || "").trim();
    if (!/^\d{4}-\d{2}-\d{2}$/.test(text))
        return null;
    const date = new Date(`${text}T00:00:00.000Z`);
    if (Number.isNaN(date.getTime()))
        return null;
    const yyyy = date.getUTCFullYear();
    const mm = String(date.getUTCMonth() + 1).padStart(2, "0");
    const dd = String(date.getUTCDate()).padStart(2, "0");
    if (`${yyyy}-${mm}-${dd}` !== text)
        return null;
    return date;
}
function dayDiff(a, b) {
    const ms = b.getTime() - a.getTime();
    return Math.floor(ms / 86_400_000);
}
function diffYearsMonthsDays(startDate, endDate) {
    let start = new Date(startDate.getTime());
    let end = new Date(endDate.getTime());
    if (start > end) {
        const tmp = start;
        start = end;
        end = tmp;
    }
    let years = end.getUTCFullYear() - start.getUTCFullYear();
    let months = end.getUTCMonth() - start.getUTCMonth();
    let days = end.getUTCDate() - start.getUTCDate();
    if (days < 0) {
        const prevMonthDate = new Date(Date.UTC(end.getUTCFullYear(), end.getUTCMonth(), 0));
        days += prevMonthDate.getUTCDate();
        months -= 1;
    }
    if (months < 0) {
        months += 12;
        years -= 1;
    }
    return { years, months, days };
}
function normalizeUrl(input) {
    const raw = String(input || "").trim();
    if (!raw)
        return "";
    if (/^https?:\/\//i.test(raw))
        return raw;
    return `https://${raw}`;
}
function headerValue(headers, key) {
    return headers.get(key) || "";
}
function extractHostname(input) {
    const normalized = normalizeUrl(input);
    if (!normalized)
        return "";
    try {
        const parsed = new URL(normalized);
        return parsed.hostname;
    }
    catch {
        return "";
    }
}
function fmtDate(dateText) {
    const d = new Date(dateText);
    if (Number.isNaN(d.getTime()))
        return "N/A";
    return d.toISOString().slice(0, 10);
}
function parseDataUrl(input) {
    const source = String(input || "");
    const match = source.match(/^data:([^;]+);base64,(.*)$/s);
    if (!match)
        return null;
    const mimeType = match[1];
    const base64 = match[2];
    try {
        const buffer = Buffer.from(base64, "base64");
        return { mimeType, buffer };
    }
    catch {
        return null;
    }
}
function toDataUrl(mimeType, buffer) {
    return `data:${mimeType};base64,${buffer.toString("base64")}`;
}
async function convertPdfBufferToDocxFallback(pdfBuffer) {
    const parser = new PDFParse({ data: pdfBuffer });
    try {
        const extracted = await parser.getText();
        const rawText = String(extracted?.text || "").replace(/\r/g, "").trim();
        const chunks = rawText
            .split(/\n{2,}/)
            .map((item) => item.trim())
            .filter(Boolean);
        const children = (chunks.length ? chunks : [""])
            .map((chunk) => chunk
            .split(/\n/)
            .map((line) => line.trim())
            .filter(Boolean)
            .join(" "))
            .map((line) => new Paragraph({ text: line, spacing: { after: 180 } }));
        const doc = new Document({
            sections: [
                {
                    children
                }
            ]
        });
        return Buffer.from(await Packer.toBuffer(doc));
    }
    finally {
        await parser.destroy().catch(() => undefined);
    }
}
function parsePdfPageSelection(selection, totalPages) {
    const text = String(selection || "all").trim().toLowerCase();
    if (!text || text === "all") {
        return Array.from({ length: totalPages }, (_, index) => index);
    }
    if (text === "first") {
        return totalPages > 0 ? [0] : [];
    }
    if (text === "last") {
        return totalPages > 0 ? [totalPages - 1] : [];
    }
    if (text === "odd") {
        return Array.from({ length: totalPages }, (_, index) => index).filter((index) => (index + 1) % 2 === 1);
    }
    if (text === "even") {
        return Array.from({ length: totalPages }, (_, index) => index).filter((index) => (index + 1) % 2 === 0);
    }
    const selected = new Set();
    const parts = text.split(",").map((part) => part.trim()).filter(Boolean);
    for (const part of parts) {
        if (/^\d+$/.test(part)) {
            const page = Number(part);
            if (page >= 1 && page <= totalPages)
                selected.add(page - 1);
            continue;
        }
        const range = part.match(/^(\d+)\s*-\s*(\d+)$/);
        if (range) {
            const start = Number(range[1]);
            const end = Number(range[2]);
            const low = Math.max(1, Math.min(start, end));
            const high = Math.min(totalPages, Math.max(start, end));
            for (let page = low; page <= high; page += 1) {
                selected.add(page - 1);
            }
        }
    }
    return Array.from(selected).sort((a, b) => a - b);
}
function escapeXml(text) {
    return text
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/\"/g, "&quot;")
        .replace(/'/g, "&apos;");
}
function sanitizePlainText(text) {
    return String(text || "").replace(/\r/g, "").trim();
}
function sanitizeForDocx(text) {
    // Keep only characters allowed in XML 1.0 to avoid corrupted DOCX files.
    return String(text || "")
        .replace(/[^\u0009\u000A\u000D\u0020-\uD7FF\uE000-\uFFFD]/g, "")
        .replace(/\s+/g, " ")
        .trim();
}
async function textToPdfBuffer(title, text) {
    const doc = await PDFDocument.create();
    const font = await doc.embedFont(StandardFonts.Helvetica);
    const pageWidth = 595;
    const pageHeight = 842;
    const margin = 45;
    const lineHeight = 14;
    const maxWidth = pageWidth - margin * 2;
    let page = doc.addPage([pageWidth, pageHeight]);
    let y = pageHeight - margin;
    const drawLine = (line, size = 11) => {
        if (y < margin) {
            page = doc.addPage([pageWidth, pageHeight]);
            y = pageHeight - margin;
        }
        const clipped = line.length > 200 ? `${line.slice(0, 200)}...` : line;
        page.drawText(clipped, { x: margin, y, size, font, maxWidth });
        y -= lineHeight;
    };
    drawLine(title, 14);
    y -= 6;
    const lines = sanitizePlainText(text).split("\n");
    for (const line of lines) {
        drawLine(line || " ");
    }
    return Buffer.from(await doc.save());
}
async function createOpenAiSpeechDataUrl(text, voice, speed, instructions) {
    if (!env.openaiApiKey)
        return null;
    try {
        const response = await fetch("https://api.openai.com/v1/audio/speech", {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                Authorization: `Bearer ${env.openaiApiKey}`
            },
            body: JSON.stringify({
                model: "gpt-4o-mini-tts",
                voice,
                input: text,
                response_format: "mp3",
                instructions,
                speed
            })
        });
        if (!response.ok) {
            return null;
        }
        const buffer = Buffer.from(await response.arrayBuffer());
        return `data:audio/mpeg;base64,${buffer.toString("base64")}`;
    }
    catch {
        return null;
    }
}
function resolveTtsProfile(voiceInput) {
    const key = String(voiceInput || "").trim().toLowerCase();
    if (key === "male") {
        return {
            openAiVoice: "onyx",
            instructions: "Speak naturally with clear pronunciation, warm tone, and smooth pacing. Male voice, avoid robotic delivery.",
            fallbackLang: "en"
        };
    }
    if (key === "india-female") {
        return {
            openAiVoice: "nova",
            instructions: "Speak naturally with clear pronunciation, Indian English accent, warm female tone, and smooth pacing. Avoid robotic delivery.",
            fallbackLang: "hi"
        };
    }
    if (key === "india-male") {
        return {
            openAiVoice: "onyx",
            instructions: "Speak naturally with clear pronunciation, Indian English accent, warm male tone, and smooth pacing. Avoid robotic delivery.",
            fallbackLang: "hi"
        };
    }
    return {
        openAiVoice: "nova",
        instructions: "Speak naturally with clear pronunciation, warm tone, and smooth pacing. Female voice, avoid robotic delivery.",
        fallbackLang: "en"
    };
}
async function createAiUsernameIdeas(input) {
    if (!env.openaiApiKey)
        return null;
    try {
        const response = await fetch("https://api.openai.com/v1/chat/completions", {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                Authorization: `Bearer ${env.openaiApiKey}`
            },
            body: JSON.stringify({
                model: env.openaiModel || "gpt-4o-mini",
                temperature: 0.9,
                max_tokens: 220,
                messages: [
                    {
                        role: "system",
                        content: "You generate social media usernames. Return only usernames, one per line, no numbering, no bullets, no explanation."
                    },
                    {
                        role: "user",
                        content: [
                            `Keyword: ${input.keyword || "user"}`,
                            `Style: ${input.style}`,
                            `Platform: ${input.platform}`,
                            `Count: ${input.count}`,
                            `Max length each: ${input.maxLength}`,
                            "Rules:",
                            "- lowercase only",
                            "- allowed chars: a-z, 0-9, underscore, dot",
                            "- avoid offensive words",
                            "- keep pronounceable and natural"
                        ].join("\n")
                    }
                ]
            })
        });
        if (!response.ok)
            return null;
        const data = (await response.json());
        const raw = data.choices?.[0]?.message?.content || "";
        const lines = raw
            .split(/\r?\n/)
            .map((line) => line.replace(/^\s*[-*\d.)]+\s*/, "").trim())
            .map((line) => sanitizeHandle(line))
            .map((line) => line.slice(0, input.maxLength))
            .filter((line) => line.length >= 4);
        const unique = Array.from(new Set(lines)).slice(0, input.count);
        return unique.length ? unique : null;
    }
    catch {
        return null;
    }
}
const namedColors = {
    black: "#111827",
    white: "#F8FAFC",
    gray: "#6B7280",
    grey: "#6B7280",
    blue: "#2563EB",
    sky: "#0EA5E9",
    cyan: "#0891B2",
    teal: "#0F766E",
    green: "#16A34A",
    lime: "#65A30D",
    yellow: "#EAB308",
    amber: "#D97706",
    orange: "#EA580C",
    red: "#DC2626",
    pink: "#DB2777",
    rose: "#E11D48",
    purple: "#7E22CE",
    violet: "#6D28D9",
    indigo: "#4F46E5",
    brown: "#92400E"
};
function normalizeHex(input) {
    const raw = String(input || "").trim().replace(/^#/, "");
    if (!raw)
        return null;
    if (/^[0-9a-fA-F]{3}$/.test(raw)) {
        const expanded = raw
            .split("")
            .map((ch) => `${ch}${ch}`)
            .join("");
        return `#${expanded.toUpperCase()}`;
    }
    if (/^[0-9a-fA-F]{6}$/.test(raw)) {
        return `#${raw.toUpperCase()}`;
    }
    return null;
}
function hexToRgb(hex) {
    const h = (normalizeHex(hex) || "#2563EB").slice(1);
    return [
        parseInt(h.slice(0, 2), 16),
        parseInt(h.slice(2, 4), 16),
        parseInt(h.slice(4, 6), 16)
    ];
}
function rgbToHsl(r, g, b) {
    const rn = r / 255;
    const gn = g / 255;
    const bn = b / 255;
    const max = Math.max(rn, gn, bn);
    const min = Math.min(rn, gn, bn);
    const d = max - min;
    let h = 0;
    const l = (max + min) / 2;
    const s = d === 0 ? 0 : d / (1 - Math.abs(2 * l - 1));
    if (d !== 0) {
        if (max === rn)
            h = 60 * (((gn - bn) / d) % 6);
        else if (max === gn)
            h = 60 * ((bn - rn) / d + 2);
        else
            h = 60 * ((rn - gn) / d + 4);
    }
    if (h < 0)
        h += 360;
    return [Math.round(h), Math.round(s * 100), Math.round(l * 100)];
}
function hslToHex(h, s, l) {
    const hue = ((h % 360) + 360) % 360;
    const sat = clip(s, 0, 100) / 100;
    const light = clip(l, 0, 100) / 100;
    const c = (1 - Math.abs(2 * light - 1)) * sat;
    const x = c * (1 - Math.abs(((hue / 60) % 2) - 1));
    const m = light - c / 2;
    let rp = 0;
    let gp = 0;
    let bp = 0;
    if (hue < 60) {
        rp = c;
        gp = x;
    }
    else if (hue < 120) {
        rp = x;
        gp = c;
    }
    else if (hue < 180) {
        gp = c;
        bp = x;
    }
    else if (hue < 240) {
        gp = x;
        bp = c;
    }
    else if (hue < 300) {
        rp = x;
        bp = c;
    }
    else {
        rp = c;
        bp = x;
    }
    const r = Math.round((rp + m) * 255);
    const g = Math.round((gp + m) * 255);
    const b = Math.round((bp + m) * 255);
    const toHex = (value) => clip(value, 0, 255).toString(16).padStart(2, "0").toUpperCase();
    return `#${toHex(r)}${toHex(g)}${toHex(b)}`;
}
function resolveColorInput(input) {
    const source = String(input || "").trim();
    if (!source) {
        return hslToHex(Math.floor(Math.random() * 360), 74, 53);
    }
    const byHex = normalizeHex(source);
    if (byHex)
        return byHex;
    const lowered = source.toLowerCase();
    const named = Object.entries(namedColors).find(([name]) => lowered.includes(name));
    if (named)
        return named[1];
    let hash = 0;
    for (let i = 0; i < lowered.length; i += 1) {
        hash = (hash << 5) - hash + lowered.charCodeAt(i);
        hash |= 0;
    }
    const seed = Math.abs(hash);
    return hslToHex(seed % 360, 60 + (seed % 20), 42 + ((seed >> 3) % 20));
}
function buildGradientCss(type, from, to, angle) {
    const safeType = ["linear", "radial", "conic"].includes(type) ? type : "linear";
    const safeAngle = Number.isFinite(angle) ? clip(Math.round(angle), 0, 360) : 135;
    if (safeType === "radial") {
        return `radial-gradient(circle at 50% 50%, ${from} 0%, ${to} 100%)`;
    }
    if (safeType === "conic") {
        return `conic-gradient(from ${safeAngle}deg at 50% 50%, ${from}, ${to}, ${from})`;
    }
    return `linear-gradient(${safeAngle}deg, ${from} 0%, ${to} 100%)`;
}
export const utilityProcessors = {
    urlEncoder: ({ text = "" }) => encodeURIComponent(String(text || "")),
    urlDecoder: ({ text = "" }) => safeDecodeURIComponent(String(text || "")),
    colorPicker: ({ color = "", toColor = "", gradientType = "linear", angle = "135" }) => {
        const baseHex = resolveColorInput(String(color || ""));
        const [r, g, b] = hexToRgb(baseHex);
        const [h, s, l] = rgbToHsl(r, g, b);
        const shades = {
            darker: hslToHex(h, s, clip(l - 18, 8, 92)),
            dark: hslToHex(h, s, clip(l - 10, 8, 92)),
            base: baseHex,
            light: hslToHex(h, s, clip(l + 10, 8, 92)),
            lighter: hslToHex(h, s, clip(l + 18, 8, 92))
        };
        const harmonies = {
            analogous: [hslToHex(h - 30, s, l), baseHex, hslToHex(h + 30, s, l)],
            monochromatic: [hslToHex(h, clip(s - 8, 10, 100), clip(l - 16, 8, 92)), baseHex, hslToHex(h, clip(s + 4, 10, 100), clip(l + 16, 8, 92))],
            complementary: [baseHex, hslToHex(h + 180, s, l)],
            splitComplementary: [baseHex, hslToHex(h + 150, s, l), hslToHex(h + 210, s, l)],
            triadic: [baseHex, hslToHex(h + 120, s, l), hslToHex(h + 240, s, l)],
            tetradic: [baseHex, hslToHex(h + 90, s, l), hslToHex(h + 180, s, l), hslToHex(h + 270, s, l)]
        };
        const gradientTo = String(toColor || "").trim()
            ? resolveColorInput(String(toColor || ""))
            : hslToHex(h + 160, clip(s + 4, 18, 95), clip(l + 2, 16, 84));
        const selectedType = String(gradientType || "linear").toLowerCase();
        const selectedAngle = clip(Math.round(Number(angle) || 135), 0, 360);
        const customGradient = {
            type: ["linear", "radial", "conic"].includes(selectedType) ? selectedType : "linear",
            angle: selectedAngle,
            from: baseHex,
            to: gradientTo,
            css: buildGradientCss(selectedType, baseHex, gradientTo, selectedAngle)
        };
        const presetGradients = [
            {
                name: "Ocean Flow",
                css: buildGradientCss("linear", shades.dark, hslToHex(h + 35, clip(s + 6, 22, 95), clip(l + 8, 24, 86)), 120)
            },
            {
                name: "Sunset Pop",
                css: buildGradientCss("linear", hslToHex(h - 35, clip(s + 12, 30, 98), clip(l + 10, 28, 86)), hslToHex(h + 22, clip(s + 10, 28, 98), clip(l + 6, 22, 84)), 135)
            },
            {
                name: "Neon Blend",
                css: buildGradientCss("conic", hslToHex(h + 80, clip(s + 16, 30, 100), clip(l + 3, 20, 88)), hslToHex(h + 220, clip(s + 12, 30, 100), clip(l + 2, 20, 84)), 180)
            },
            {
                name: "Soft Glow",
                css: buildGradientCss("radial", shades.lighter, shades.dark, 0)
            }
        ];
        const allColors = Array.from(new Set([
            ...Object.values(shades),
            ...harmonies.analogous,
            ...harmonies.monochromatic,
            ...harmonies.complementary,
            ...harmonies.splitComplementary,
            ...harmonies.triadic,
            ...harmonies.tetradic,
            gradientTo
        ]));
        return {
            hex: baseHex,
            rgb: `rgb(${r}, ${g}, ${b})`,
            hsl: `hsl(${h}, ${s}%, ${l}%)`,
            shades,
            harmonies,
            gradients: {
                custom: customGradient,
                presets: presetGradients
            },
            allColors
        };
    },
    htmlMinifier: ({ text = "" }) => {
        const source = String(text || "");
        if (!source.trim())
            return "Please provide HTML code to minify.";
        return minifyHtml(source);
    },
    cssMinifier: ({ text = "" }) => {
        const source = String(text || "");
        if (!source.trim())
            return "Please provide CSS code to minify.";
        return minifyCss(source);
    },
    javascriptMinifier: ({ text = "" }) => {
        const source = String(text || "");
        if (!source.trim())
            return "Please provide JavaScript code to minify.";
        return minifyJs(source);
    },
    regexTester: ({ pattern = "", flags = "", text = "" }) => {
        const sourcePattern = String(pattern || "").trim();
        const sourceFlags = String(flags || "").trim();
        const sourceText = String(text || "");
        if (!sourcePattern) {
            return "Please provide a regex pattern.";
        }
        try {
            const regex = new RegExp(sourcePattern, sourceFlags);
            const globalRegex = sourceFlags.includes("g") ? regex : new RegExp(sourcePattern, `${sourceFlags}g`);
            const matches = Array.from(sourceText.matchAll(globalRegex));
            const summary = [
                `Pattern: /${sourcePattern}/${sourceFlags}`,
                `Total Matches: ${matches.length}`,
                matches.length ? "Matched Values:" : "No matches found."
            ];
            if (!matches.length) {
                return summary.join("\n");
            }
            const lines = matches.slice(0, 50).map((match, index) => {
                const idx = typeof match.index === "number" ? match.index : -1;
                return `${index + 1}. ${match[0]} (index: ${idx})`;
            });
            return [...summary, ...lines].join("\n");
        }
        catch {
            return "Invalid regex pattern or flags. Please check your input.";
        }
    },
    randomNumberGenerator: ({ min = "1", max = "100", count = "1", mode = "integer", decimals = "2", unique = "no" }) => {
        const safeMin = Number(min);
        const safeMax = Number(max);
        const safeCount = Number(count);
        const lower = Number.isFinite(safeMin) ? safeMin : 1;
        const upper = Number.isFinite(safeMax) ? safeMax : 100;
        const total = Math.min(Math.max(Number.isFinite(safeCount) ? Math.floor(safeCount) : 1, 1), 100);
        const numberMode = String(mode || "integer").toLowerCase() === "decimal" ? "decimal" : "integer";
        const precision = clip(Math.floor(Number(decimals) || 2), 0, 8);
        const needsUnique = String(unique || "no").toLowerCase() === "yes";
        if (lower > upper) {
            return "Minimum value cannot be greater than maximum value.";
        }
        if (numberMode === "integer" && needsUnique) {
            const span = Math.floor(upper) - Math.ceil(lower) + 1;
            if (span < total) {
                return "Cannot generate unique integers: range is too small for requested count.";
            }
        }
        const used = new Set();
        const maxAttempts = total * 30;
        const results = [];
        for (let i = 0; i < maxAttempts && results.length < total; i += 1) {
            const raw = Math.random() * (upper - lower) + lower;
            const next = numberMode === "integer"
                ? Math.floor(raw + 1e-9)
                : Number(raw.toFixed(precision));
            const key = String(next);
            if (needsUnique && used.has(key)) {
                continue;
            }
            used.add(key);
            if (numberMode === "decimal") {
                results.push(Number(next).toFixed(precision));
            }
            else {
                results.push(Number(next));
            }
        }
        if (results.length < total) {
            return "Unable to satisfy unique/random constraints for requested range. Try wider range or lower count.";
        }
        if (results.length === 1) {
            return String(results[0]);
        }
        return results.join("\n");
    },
    usernameGenerator: async ({ keyword = "", style = "clean", platform = "general", count = "8" }) => {
        const safeKeyword = sanitizeHandle(toSlugText(String(keyword || "")) || "user");
        const safeStyle = String(style || "clean").toLowerCase();
        const safePlatform = String(platform || "general").toLowerCase();
        const total = Math.min(Math.max(Math.floor(Number(count) || 8), 1), 30);
        const prefixes = ["the", "real", "official", "its", "hey", "get", "iam", "heyits", "try", "my"];
        const suffixes = ["hq", "zone", "verse", "lab", "pro", "daily", "plus", "now", "online", "live"];
        const gamingWords = ["ghost", "sniper", "pixel", "nova", "vortex", "shadow", "blaze", "rift", "arena", "fragger"];
        const proWords = ["AI TOOLS", "works", "builds", "systems", "craft", "flows", "logic", "stack", "labs", "agency"];
        const creatorWords = ["creates", "stories", "shots", "edits", "vlogs", "designs", "bytes", "writes"];
        const platformMaxLength = {
            instagram: 30,
            x: 15,
            youtube: 30,
            tiktok: 24,
            github: 39,
            general: 30
        };
        const maxLen = platformMaxLength[safePlatform] || 30;
        const aiUsernames = await createAiUsernameIdeas({
            keyword: safeKeyword,
            style: safeStyle,
            platform: safePlatform,
            count: total,
            maxLength: maxLen
        });
        if (aiUsernames) {
            return aiUsernames.join("\n");
        }
        const generated = Array.from({ length: total * 3 }, () => {
            const number = Math.floor(Math.random() * 9000) + 100;
            const tiny = Math.floor(Math.random() * 90) + 10;
            if (safeStyle === "gaming") {
                return `${randomFrom(gamingWords)}_${safeKeyword}${tiny}`;
            }
            if (safeStyle === "pro") {
                return `${safeKeyword}${randomFrom(proWords)}`;
            }
            if (safeStyle === "creator") {
                return `${safeKeyword}${randomFrom(creatorWords)}`;
            }
            if (safeStyle === "minimal") {
                return `${safeKeyword}${Math.floor(Math.random() * 900) + 100}`;
            }
            if (safeStyle === "random") {
                return `${randomFrom(prefixes)}${safeKeyword}${randomFrom(suffixes)}${Math.floor(Math.random() * 99)}`;
            }
            return `${randomFrom(prefixes)}${safeKeyword}${number}`;
        })
            .map((item) => sanitizeHandle(item))
            .map((item) => item.slice(0, maxLen))
            .filter((item) => item.length >= 4);
        return Array.from(new Set(generated)).slice(0, total).join("\n");
    },
    textToSpeech: async ({ text = "", voice = "female", speed = "1.0" }) => {
        const sourceText = String(text || "").trim();
        if (!sourceText) {
            return "Please provide text to convert into speech.";
        }
        const selectedSpeed = clip(Number(speed) || 1, 0.25, 4);
        const trimmed = sourceText.slice(0, 1800);
        const profile = resolveTtsProfile(String(voice));
        const aiSpeech = await createOpenAiSpeechDataUrl(trimmed, profile.openAiVoice, selectedSpeed, profile.instructions);
        if (aiSpeech) {
            return aiSpeech;
        }
        const fallback = `https://translate.google.com/translate_tts?ie=UTF-8&client=tw-ob&tl=${encodeURIComponent(profile.fallbackLang)}&q=${encodeURIComponent(trimmed)}`;
        return fallback;
    },
    fakeEmailGenerator: ({ name = "", domain = "mailinator.com", count = "5" }) => {
        const safeName = sanitizeHandle(toSlugText(String(name || "")));
        const validDomains = ["mailinator.com", "example.com", "tempmail.dev", "fakemail.test", "testmail.app"];
        const selectedDomain = validDomains.includes(String(domain)) ? String(domain) : "mailinator.com";
        const total = Math.min(Math.max(Math.floor(Number(count) || 5), 1), 30);
        const firstNames = ["alex", "jordan", "taylor", "sam", "casey", "morgan", "riley", "jamie", "aarav", "riya", "aditya", "sara"];
        const lastNames = ["sharma", "patel", "khan", "williams", "garcia", "brown", "miller", "davis", "mehta", "singh", "verma", "jones"];
        const separators = [".", "_", ""];
        const emails = Array.from({ length: total * 4 }, () => {
            const first = randomFrom(firstNames);
            const last = randomFrom(lastNames);
            const sep = randomFrom(separators);
            const yearOrNum = randomFrom([String(Math.floor(Math.random() * 90) + 10), String(Math.floor(Math.random() * 9000) + 100), ""]);
            const alias = safeName || `${first}${sep}${last}`;
            return `${sanitizeHandle(alias)}${yearOrNum}@${selectedDomain}`;
        }).map((item) => item.toLowerCase().replace(/\.{2,}/g, ".").replace(/_{2,}/g, "_"));
        return Array.from(new Set(emails)).slice(0, total).join("\n");
    },
    ageCalculator: ({ dob = "", asOf = "" }) => {
        const birthDate = parseIsoDate(String(dob || ""));
        if (!birthDate) {
            return "Invalid date of birth. Use YYYY-MM-DD format.";
        }
        const asOfDate = String(asOf || "").trim()
            ? parseIsoDate(String(asOf || ""))
            : new Date();
        if (!asOfDate) {
            return "Invalid as-of date. Use YYYY-MM-DD format.";
        }
        const asOfUtc = new Date(Date.UTC(asOfDate.getUTCFullYear(), asOfDate.getUTCMonth(), asOfDate.getUTCDate()));
        if (birthDate > asOfUtc) {
            return "Date of birth cannot be in the future.";
        }
        const exact = diffYearsMonthsDays(birthDate, asOfUtc);
        const totalDays = dayDiff(birthDate, asOfUtc);
        const totalMonths = exact.years * 12 + exact.months;
        return [
            `Age: ${exact.years} years, ${exact.months} months, ${exact.days} days`,
            `Total Months: ${totalMonths}`,
            `Total Days: ${totalDays}`
        ].join("\n");
    },
    percentageCalculator: ({ value = 0, total = 0 }) => {
        const safeValue = asNumber(value, 0);
        const safeTotal = asNumber(total, 0);
        if (safeTotal === 0) {
            return "Total cannot be zero.";
        }
        const percentage = (safeValue / safeTotal) * 100;
        return [
            `${safeValue} is ${percentage.toFixed(2)}% of ${safeTotal}`,
            `Formula: (${safeValue} / ${safeTotal}) * 100`
        ].join("\n");
    },
    loanEmiCalculator: ({ principal = 0, annualRate = 0, tenureMonths = 0, tenureUnit = "months" }) => {
        const p = asNumber(principal, 0);
        const annual = asNumber(annualRate, 0);
        const tenureValue = asNumber(tenureMonths, 0);
        const unit = String(tenureUnit || "months").toLowerCase() === "years" ? "years" : "months";
        const n = Math.round(unit === "years" ? tenureValue * 12 : tenureValue);
        if (p <= 0 || n <= 0) {
            return "Principal and tenure must be greater than zero.";
        }
        if (annual < 0 || annual > 100) {
            return "Annual interest rate should be between 0 and 100.";
        }
        const monthlyRate = annual / 12 / 100;
        const emi = monthlyRate === 0
            ? p / n
            : (p * monthlyRate * (1 + monthlyRate) ** n) / ((1 + monthlyRate) ** n - 1);
        const totalPayment = emi * n;
        const totalInterest = totalPayment - p;
        return [
            `Monthly EMI: ${emi.toFixed(2)}`,
            `Tenure Considered: ${n} months`,
            `Total Interest: ${totalInterest.toFixed(2)}`,
            `Total Payment: ${totalPayment.toFixed(2)}`
        ].join("\n");
    },
    discountCalculator: ({ originalPrice = 0, discountPercent = 0 }) => {
        const price = asNumber(originalPrice, 0);
        const discount = asNumber(discountPercent, 0);
        if (price < 0 || discount < 0) {
            return "Original price and discount must be non-negative.";
        }
        const discountAmount = (price * discount) / 100;
        const finalPrice = price - discountAmount;
        return [
            `Discount Amount: ${discountAmount.toFixed(2)}`,
            `Final Price: ${finalPrice.toFixed(2)}`,
            `You Save: ${discountAmount.toFixed(2)}`
        ].join("\n");
    },
    dateDifferenceCalculator: ({ fromDate = "", toDate = "" }) => {
        const from = parseIsoDate(String(fromDate || ""));
        const to = parseIsoDate(String(toDate || ""));
        if (!from || !to) {
            return "Invalid date format. Use YYYY-MM-DD for both dates.";
        }
        const exact = diffYearsMonthsDays(from, to);
        const totalDays = Math.abs(dayDiff(from, to));
        const totalWeeks = totalDays / 7;
        return [
            `Difference: ${exact.years} years, ${exact.months} months, ${exact.days} days`,
            `Total Days: ${totalDays}`,
            `Total Weeks: ${totalWeeks.toFixed(2)}`
        ].join("\n");
    },
    ipAddressFinder: async ({ ip = "" }) => {
        const targetIp = String(ip || "").trim();
        const endpoint = targetIp
            ? `http://ip-api.com/json/${encodeURIComponent(targetIp)}?fields=status,message,query,country,regionName,city,zip,timezone,isp,org,as,lat,lon`
            : "http://ip-api.com/json/?fields=status,message,query,country,regionName,city,zip,timezone,isp,org,as,lat,lon";
        try {
            const response = await fetch(endpoint);
            if (!response.ok) {
                return "Unable to fetch IP details right now.";
            }
            const data = (await response.json());
            if (String(data.status || "") !== "success") {
                return `IP lookup failed: ${String(data.message || "Unknown error")}`;
            }
            return [
                `IP: ${String(data.query || "N/A")}`,
                `Country: ${String(data.country || "N/A")}`,
                `Region: ${String(data.regionName || "N/A")}`,
                `City: ${String(data.city || "N/A")}`,
                `ZIP: ${String(data.zip || "N/A")}`,
                `Timezone: ${String(data.timezone || "N/A")}`,
                `ISP: ${String(data.isp || "N/A")}`,
                `Organization: ${String(data.org || "N/A")}`,
                `AS: ${String(data.as || "N/A")}`,
                `Coordinates: ${String(data.lat || "N/A")}, ${String(data.lon || "N/A")}`
            ].join("\n");
        }
        catch {
            return "Unable to fetch IP details right now.";
        }
    },
    websiteUptimeChecker: async ({ url = "" }) => {
        const targetUrl = normalizeUrl(String(url || ""));
        if (!targetUrl) {
            return "Please provide a website URL.";
        }
        try {
            const start = Date.now();
            const response = await fetch(targetUrl, {
                method: "GET",
                redirect: "follow"
            });
            const end = Date.now();
            const latency = end - start;
            const isUp = response.ok;
            return [
                `URL: ${targetUrl}`,
                `Status: ${isUp ? "UP" : "DOWN"}`,
                `HTTP Code: ${response.status}`,
                `Response Time: ${latency} ms`
            ].join("\n");
        }
        catch (error) {
            const message = error instanceof Error ? error.message : "Network error";
            return [
                `URL: ${targetUrl}`,
                "Status: DOWN",
                `Error: ${message}`
            ].join("\n");
        }
    },
    httpHeaderChecker: async ({ url = "" }) => {
        const targetUrl = normalizeUrl(String(url || ""));
        if (!targetUrl) {
            return "Please provide a website URL.";
        }
        try {
            const response = await fetch(targetUrl, {
                method: "GET",
                redirect: "follow"
            });
            const headersToShow = [
                "content-type",
                "content-length",
                "cache-control",
                "server",
                "strict-transport-security",
                "x-frame-options",
                "x-content-type-options",
                "referrer-policy",
                "content-security-policy"
            ];
            const lines = [
                `URL: ${targetUrl}`,
                `HTTP Code: ${response.status}`,
                "Headers:"
            ];
            for (const key of headersToShow) {
                const value = headerValue(response.headers, key);
                if (value) {
                    lines.push(`${key}: ${value}`);
                }
            }
            if (lines.length === 3) {
                lines.push("No common headers were found.");
            }
            return lines.join("\n");
        }
        catch (error) {
            const message = error instanceof Error ? error.message : "Network error";
            return `Unable to fetch headers: ${message}`;
        }
    },
    passwordStrengthChecker: ({ password = "" }) => {
        const text = String(password || "");
        if (!text) {
            return "Please provide a password.";
        }
        const checks = {
            length: text.length >= 12,
            lower: /[a-z]/.test(text),
            upper: /[A-Z]/.test(text),
            number: /\d/.test(text),
            symbol: /[^A-Za-z0-9]/.test(text),
            noSpaces: !/\s/.test(text)
        };
        const score = (checks.length ? 30 : 0) +
            (checks.lower ? 15 : 0) +
            (checks.upper ? 15 : 0) +
            (checks.number ? 15 : 0) +
            (checks.symbol ? 20 : 0) +
            (checks.noSpaces ? 5 : 0);
        const level = score >= 85 ? "Strong" : score >= 60 ? "Medium" : "Weak";
        const suggestions = [
            !checks.length ? "Use at least 12 characters." : "",
            !checks.lower ? "Add lowercase letters." : "",
            !checks.upper ? "Add uppercase letters." : "",
            !checks.number ? "Add at least one number." : "",
            !checks.symbol ? "Add at least one symbol." : "",
            !checks.noSpaces ? "Avoid spaces in password." : ""
        ].filter(Boolean);
        return [
            `Score: ${score}/100`,
            `Strength: ${level}`,
            `Has Lowercase: ${checks.lower ? "Yes" : "No"}`,
            `Has Uppercase: ${checks.upper ? "Yes" : "No"}`,
            `Has Number: ${checks.number ? "Yes" : "No"}`,
            `Has Symbol: ${checks.symbol ? "Yes" : "No"}`,
            suggestions.length ? `Suggestions: ${suggestions.join(" ")}` : "Suggestions: Looks good."
        ].join("\n");
    },
    sha256HashGenerator: ({ text = "" }) => {
        const source = String(text || "");
        return createHash("sha256").update(source, "utf8").digest("hex");
    },
    md5HashGenerator: ({ text = "" }) => {
        const source = String(text || "");
        return createHash("md5").update(source, "utf8").digest("hex");
    },
    bcryptGenerator: async ({ text = "", rounds = 10 }) => {
        const source = String(text || "");
        if (!source) {
            return "Please provide text/password to hash.";
        }
        const cost = clip(Math.round(asNumber(rounds, 10)), 4, 14);
        const hash = await bcrypt.hash(source, cost);
        return [
            `Rounds: ${cost}`,
            `Bcrypt Hash: ${hash}`
        ].join("\n");
    },
    sslChecker: async ({ host = "" }) => {
        const hostname = extractHostname(String(host || ""));
        if (!hostname) {
            return "Please provide a valid domain or URL.";
        }
        try {
            const cert = await new Promise((resolve, reject) => {
                const socket = tls.connect({
                    host: hostname,
                    port: 443,
                    servername: hostname,
                    rejectUnauthorized: false,
                    timeout: 10000
                }, () => {
                    const peer = socket.getPeerCertificate();
                    socket.end();
                    resolve(peer);
                });
                socket.on("error", (error) => reject(error));
                socket.on("timeout", () => {
                    socket.destroy();
                    reject(new Error("SSL connection timeout"));
                });
            });
            if (!cert || !cert.valid_to) {
                return "SSL certificate not found.";
            }
            const validToDate = new Date(cert.valid_to);
            const now = new Date();
            const daysLeft = Math.ceil((validToDate.getTime() - now.getTime()) / 86_400_000);
            return [
                `Host: ${hostname}`,
                `Issuer: ${cert.issuer?.O || cert.issuer?.CN || "N/A"}`,
                `Subject: ${cert.subject?.CN || "N/A"}`,
                `Valid From: ${fmtDate(cert.valid_from || "")}`,
                `Valid To: ${fmtDate(cert.valid_to || "")}`,
                `Days Left: ${daysLeft}`,
                `Status: ${daysLeft >= 0 ? "Valid" : "Expired"}`
            ].join("\n");
        }
        catch (error) {
            const message = error instanceof Error ? error.message : "SSL check failed";
            return `Unable to check SSL: ${message}`;
        }
    },
    dnsLookupTool: async ({ domain = "" }) => {
        const host = extractHostname(String(domain || "")) || String(domain || "").trim();
        if (!host) {
            return "Please provide a valid domain.";
        }
        async function safeResolve(resolver) {
            try {
                return await resolver();
            }
            catch {
                return null;
            }
        }
        const [a, aaaa, mx, ns, txt, cname] = await Promise.all([
            safeResolve(() => dns.resolve4(host)),
            safeResolve(() => dns.resolve6(host)),
            safeResolve(() => dns.resolveMx(host)),
            safeResolve(() => dns.resolveNs(host)),
            safeResolve(() => dns.resolveTxt(host)),
            safeResolve(() => dns.resolveCname(host))
        ]);
        const lines = [`Domain: ${host}`];
        if (Array.isArray(a) && a.length)
            lines.push(`A: ${a.join(", ")}`);
        if (Array.isArray(aaaa) && aaaa.length)
            lines.push(`AAAA: ${aaaa.join(", ")}`);
        if (Array.isArray(mx) && mx.length) {
            lines.push(`MX: ${mx.map((item) => `${item.exchange} (priority ${item.priority})`).join(", ")}`);
        }
        if (Array.isArray(ns) && ns.length)
            lines.push(`NS: ${ns.join(", ")}`);
        if (Array.isArray(txt) && txt.length)
            lines.push(`TXT: ${txt.map((item) => item.join("")).join(" | ")}`);
        if (Array.isArray(cname) && cname.length)
            lines.push(`CNAME: ${cname.join(", ")}`);
        if (lines.length === 1) {
            lines.push("No DNS records found or lookup failed.");
        }
        return lines.join("\n");
    },
    pdfToWordConverter: async ({ pdfData = "" }) => {
        const parsed = parseDataUrl(String(pdfData || ""));
        if (!parsed || !parsed.mimeType.includes("pdf")) {
            return "Please upload a valid PDF file.";
        }
        let inputPath = "";
        let outputFile = "";
        try {
            const tempDir = path.join(process.cwd(), "temp");
            if (!fs.existsSync(tempDir)) {
                fs.mkdirSync(tempDir, { recursive: true });
            }
            const stamp = `${Date.now()}-${Math.floor(Math.random() * 10_000)}`;
            inputPath = path.join(tempDir, `input-${stamp}.pdf`);
            outputFile = path.join(tempDir, `input-${stamp}.docx`);
            fs.writeFileSync(inputPath, parsed.buffer);
            const officeBinary = `"${sofficePath}"`;
            const convertCommands = [
                `${officeBinary} --headless --nologo --nofirststartwizard --convert-to "docx:MS Word 2007 XML" --infilter="writer_pdf_import" "${inputPath}" --outdir "${tempDir}"`,
                `${officeBinary} --headless --nologo --nofirststartwizard --convert-to "docx:MS Word 2007 XML" "${inputPath}" --outdir "${tempDir}"`,
                `${officeBinary} --headless --nologo --nofirststartwizard --convert-to docx "${inputPath}" --outdir "${tempDir}"`
            ];
            let convertedByLibreOffice = false;
            for (const command of convertCommands) {
                try {
                    await execAsync(command);
                    if (fs.existsSync(outputFile) && fs.statSync(outputFile).size > 0) {
                        convertedByLibreOffice = true;
                        break;
                    }
                }
                catch {
                    // try next conversion variant
                }
            }
            const buffer = convertedByLibreOffice
                ? fs.readFileSync(outputFile)
                : await convertPdfBufferToDocxFallback(parsed.buffer);
            return toDataUrl("application/vnd.openxmlformats-officedocument.wordprocessingml.document", buffer);
        }
        catch (error) {
            console.error(error);
            const message = error instanceof Error ? error.message : "Conversion failed";
            return `Unable to convert PDF to Word: ${message}`;
        }
        finally {
            if (inputPath && fs.existsSync(inputPath)) {
                fs.unlinkSync(inputPath);
            }
            if (outputFile && fs.existsSync(outputFile)) {
                fs.unlinkSync(outputFile);
            }
        }
    },
    wordToPdfConverter: async ({ wordData = "" }) => {
        const parsed = parseDataUrl(String(wordData || ""));
        if (!parsed) {
            return "Please upload a valid Word file.";
        }
        try {
            const tempDir = path.join(process.cwd(), "temp");
            if (!fs.existsSync(tempDir)) {
                fs.mkdirSync(tempDir, { recursive: true });
            }
            const inputPath = path.join(tempDir, `input-${Date.now()}.docx`);
            fs.writeFileSync(inputPath, parsed.buffer);
            const sofficePath = `"C:\\Program Files\\LibreOffice\\program\\soffice.exe"`;
            const command = `${sofficePath} --headless --nologo --nofirststartwizard ` +
                `--convert-to pdf "${inputPath}" --outdir "${tempDir}"`;
            await execAsync(command);
            const outputFile = path.join(tempDir, path.basename(inputPath, ".docx") + ".pdf");
            if (!fs.existsSync(outputFile)) {
                throw new Error("Conversion failed. Output file not created.");
            }
            const buffer = fs.readFileSync(outputFile);
            fs.unlinkSync(inputPath);
            fs.unlinkSync(outputFile);
            return toDataUrl("application/pdf", buffer);
        }
        catch (error) {
            console.error(error);
            const message = error instanceof Error ? error.message : "Conversion failed";
            return `Unable to convert Word to PDF: ${message}`;
        }
    },
    pdfToJpgConverter: async ({ pdfData = "" }) => {
        const parsed = parseDataUrl(String(pdfData || ""));
        if (!parsed || !parsed.mimeType.includes("pdf")) {
            return "Please upload a valid PDF file.";
        }
        try {
            const tempDir = path.join(process.cwd(), "temp");
            if (!fs.existsSync(tempDir)) {
                fs.mkdirSync(tempDir, { recursive: true });
            }
            const inputPath = path.join(tempDir, `input-${Date.now()}.pdf`);
            const outputPrefix = path.join(tempDir, `output-${Date.now()}`);
            fs.writeFileSync(inputPath, parsed.buffer);
            const command = `pdftoppm -jpeg -r 300 "${inputPath}" "${outputPrefix}"`;
            await execAsync(command);
            const outputFile = `${outputPrefix}-1.jpg`;
            if (!fs.existsSync(outputFile)) {
                throw new Error("Conversion failed. JPG not created.");
            }
            const buffer = fs.readFileSync(outputFile);
            fs.unlinkSync(inputPath);
            fs.unlinkSync(outputFile);
            return toDataUrl("image/jpeg", buffer);
        }
        catch (error) {
            console.error(error);
            const message = error instanceof Error ? error.message : "Conversion failed";
            return `Unable to convert PDF to JPG: ${message}`;
        }
    },
    jpgToPdfConverter: async ({ imageData = "" }) => {
        const parsed = parseDataUrl(String(imageData || ""));
        if (!parsed || !parsed.mimeType.startsWith("image/")) {
            return "Please upload a valid image file.";
        }
        try {
            const pdfDoc = await PDFDocument.create();
            let imageBytes = parsed.buffer;
            let embedType = parsed.mimeType.includes("png") ? "png" : "jpg";
            if (parsed.mimeType.includes("webp")) {
                imageBytes = await sharp(parsed.buffer).jpeg({ quality: 92 }).toBuffer();
                embedType = "jpg";
            }
            const image = embedType === "png"
                ? await pdfDoc.embedPng(imageBytes)
                : await pdfDoc.embedJpg(imageBytes);
            const { width, height } = image.scale(1);
            const page = pdfDoc.addPage([width, height]);
            page.drawImage(image, { x: 0, y: 0, width, height });
            const pdf = Buffer.from(await pdfDoc.save());
            return toDataUrl("application/pdf", pdf);
        }
        catch (error) {
            const message = error instanceof Error ? error.message : "Conversion failed";
            return `Unable to convert image to PDF: ${message}`;
        }
    },
    pdfCompressor: async ({ pdfData = "" }) => {
        const parsed = parseDataUrl(String(pdfData || ""));
        if (!parsed || !parsed.mimeType.includes("pdf")) {
            return "Please upload a valid PDF file.";
        }
        try {
            const tempDir = path.join(process.cwd(), "temp");
            if (!fs.existsSync(tempDir)) {
                fs.mkdirSync(tempDir, { recursive: true });
            }
            const inputPath = path.join(tempDir, `input-${Date.now()}.pdf`);
            const outputPath = path.join(tempDir, `compressed-${Date.now()}.pdf`);
            fs.writeFileSync(inputPath, parsed.buffer);
            const gsPath = `"C:\\Program Files\\gs\\gs10.07.0\\bin\\gswin64c.exe"`;
            const command = `${gsPath} -sDEVICE=pdfwrite ` +
                `-dCompatibilityLevel=1.4 ` +
                `-dPDFSETTINGS=/ebook ` +
                `-dNOPAUSE -dQUIET -dBATCH ` +
                `-sOutputFile="${outputPath}" "${inputPath}"`;
            await execAsync(command);
            if (!fs.existsSync(outputPath)) {
                throw new Error("Compression failed. Output file not created.");
            }
            const buffer = fs.readFileSync(outputPath);
            fs.unlinkSync(inputPath);
            fs.unlinkSync(outputPath);
            return toDataUrl("application/pdf", buffer);
        }
        catch (error) {
            console.error(error);
            const message = error instanceof Error ? error.message : "Compression failed";
            return `Unable to compress PDF: ${message}`;
        }
    },
    mergePdf: async ({ pdfDataOne = "", pdfDataTwo = "", pdfDataThree = "" }) => {
        const candidates = [pdfDataOne, pdfDataTwo, pdfDataThree]
            .map((item) => String(item || "").trim())
            .filter(Boolean);
        if (candidates.length < 2) {
            return "Please upload at least 2 PDF files.";
        }
        try {
            const mergedDoc = await PDFDocument.create();
            for (const item of candidates) {
                const parsed = parseDataUrl(item);
                if (!parsed || !parsed.mimeType.includes("pdf")) {
                    return "Please upload valid PDF files only.";
                }
                try {
                    const sourceDoc = await PDFDocument.load(parsed.buffer, {
                        ignoreEncryption: true,
                    });
                    const pageIndices = sourceDoc.getPageIndices();
                    if (!pageIndices.length)
                        continue;
                    const copiedPages = await mergedDoc.copyPages(sourceDoc, pageIndices);
                    copiedPages.forEach((page) => mergedDoc.addPage(page));
                }
                catch {
                    // skip corrupted pdf instead of crashing
                    continue;
                }
            }
            if (mergedDoc.getPageCount() === 0) {
                return "Could not merge PDFs because no pages were found.";
            }
            const mergedBuffer = Buffer.from(await mergedDoc.save({
                useObjectStreams: true,
            }));
            return toDataUrl("application/pdf", mergedBuffer);
        }
        catch (error) {
            console.error(error);
            const message = error instanceof Error ? error.message : "Merge failed";
            return `Unable to merge PDF files: ${message}`;
        }
    },
    onlinePdfEditor: async ({ htmlContent = "" }) => {
        const safeHtml = String(htmlContent || "").trim();
        if (!safeHtml) {
            return "Please provide editable HTML content.";
        }
        let htmlPath = "";
        let pdfPath = "";
        try {
            const tempDir = path.join(process.cwd(), "temp");
            if (!fs.existsSync(tempDir)) {
                fs.mkdirSync(tempDir, { recursive: true });
            }
            const stamp = Date.now();
            htmlPath = path.join(tempDir, `edit-${stamp}.html`);
            pdfPath = path.join(tempDir, `edit-${stamp}.pdf`);
            fs.writeFileSync(htmlPath, safeHtml, "utf8");
            const sofficePath = `"C:\\Program Files\\LibreOffice\\program\\soffice.exe"`;
            await execAsync(`${sofficePath} --headless --nologo --nofirststartwizard --convert-to "pdf:writer_pdf_Export" "${htmlPath}" --outdir "${tempDir}"`);
            if (!fs.existsSync(pdfPath)) {
                throw new Error("Converted PDF file was not generated.");
            }
            const pdfBuffer = fs.readFileSync(pdfPath);
            return toDataUrl("application/pdf", pdfBuffer);
        }
        catch (e) {
            console.error(e);
            const message = e instanceof Error ? e.message : "Unknown error";
            return `PDF edit failed: ${message}`;
        }
        finally {
            if (htmlPath && fs.existsSync(htmlPath)) {
                fs.unlinkSync(htmlPath);
            }
            if (pdfPath && fs.existsSync(pdfPath)) {
                fs.unlinkSync(pdfPath);
            }
        }
    },
    excelToPdfConverter: async ({ excelData = "" }) => {
        const parsed = parseDataUrl(String(excelData || ""));
        if (!parsed) {
            return "Please upload a valid Excel file.";
        }
        try {
            const tempDir = path.join(process.cwd(), "temp");
            if (!fs.existsSync(tempDir)) {
                fs.mkdirSync(tempDir, { recursive: true });
            }
            const inputPath = path.join(tempDir, `input-${Date.now()}.xlsx`);
            fs.writeFileSync(inputPath, parsed.buffer);
            const sofficePath = `"C:\\Program Files\\LibreOffice\\program\\soffice.exe"`;
            const command = `${sofficePath} --headless --nologo --nofirststartwizard ` +
                `--convert-to pdf "${inputPath}" --outdir "${tempDir}"`;
            await execAsync(command);
            const outputFile = path.join(tempDir, path.basename(inputPath, ".xlsx") + ".pdf");
            if (!fs.existsSync(outputFile)) {
                throw new Error("Conversion failed. Output file not created.");
            }
            const buffer = fs.readFileSync(outputFile);
            fs.unlinkSync(inputPath);
            fs.unlinkSync(outputFile);
            return toDataUrl("application/pdf", buffer);
        }
        catch (error) {
            console.error(error);
            const message = error instanceof Error ? error.message : "Conversion failed";
            return `Unable to convert Excel to PDF: ${message}`;
        }
    },
    powerPointToPdfConverter: async ({ pptData = "" }) => {
        const parsed = parseDataUrl(String(pptData || ""));
        if (!parsed) {
            return "Please upload a valid PowerPoint file.";
        }
        try {
            const tempDir = path.join(process.cwd(), "temp");
            if (!fs.existsSync(tempDir)) {
                fs.mkdirSync(tempDir, { recursive: true });
            }
            const inputPath = path.join(tempDir, `input-${Date.now()}.pptx`);
            fs.writeFileSync(inputPath, parsed.buffer);
            const sofficePath = `"C:\\Program Files\\LibreOffice\\program\\soffice.exe"`;
            const command = `${sofficePath} --headless --nologo --nofirststartwizard ` +
                `--convert-to pdf "${inputPath}" --outdir "${tempDir}"`;
            await execAsync(command);
            const outputFile = path.join(tempDir, path.basename(inputPath, ".pptx") + ".pdf");
            if (!fs.existsSync(outputFile)) {
                throw new Error("Conversion failed. Output file not created.");
            }
            const buffer = fs.readFileSync(outputFile);
            fs.unlinkSync(inputPath);
            fs.unlinkSync(outputFile);
            return toDataUrl("application/pdf", buffer);
        }
        catch (error) {
            console.error(error);
            const message = error instanceof Error ? error.message : "Conversion failed";
            return `Unable to convert PowerPoint to PDF: ${message}`;
        }
    },
    loremIpsumGenerator: ({ length = 20 }) => {
        const requested = Math.floor(asNumber(length, 20));
        const totalWords = clip(requested || 20, 1, 1000);
        const seedWords = ("lorem ipsum dolor sit amet consectetur adipiscing elit sed do eiusmod tempor incididunt ut labore et dolore magna aliqua " +
            "ut enim ad minim veniam quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat " +
            "duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur " +
            "excepteur sint occaecat cupidatat non proident sunt in culpa qui officia deserunt mollit anim id est laborum").split(/\s+/).filter(Boolean);
        const words = Array.from({ length: totalWords }, (_, index) => seedWords[index % seedWords.length]);
        const sentence = words.join(" ");
        return sentence.charAt(0).toUpperCase() + sentence.slice(1) + ".";
    },
    markdownToHtmlConverter: async ({ markdown = "" }) => {
        const source = String(markdown || "");
        if (!source.trim()) {
            return "Please provide Markdown content.";
        }
        const html = marked.parse(source);
        return typeof html === "string" ? html : await html;
    },
    xmlSitemapGenerator: ({ domain = "", urls = "", priority = "0.8", changefreq = "weekly" }) => {
        const domainInput = String(domain || "").trim().toLowerCase();
        if (!domainInput) {
            return "Please provide a domain name.";
        }
        const baseUrl = normalizeUrl(domainInput);
        const baseHost = extractHostname(baseUrl) || domainInput;
        const safeUrl = `https://${baseHost}`;
        const safePriority = Math.min(1.0, Math.max(0.0, parseFloat(String(priority || "0.8")) || 0.8));
        const safeChangefreq = ["always", "hourly", "daily", "weekly", "monthly", "yearly", "never"].includes(String(changefreq))
            ? String(changefreq)
            : "weekly";
        const urlList = String(urls || "")
            .split("\n")
            .map((u) => u.trim())
            .filter(Boolean)
            .slice(0, 50000);
        const sitemapUrls = ["/", ...urlList.map((u) => (u.startsWith("/") ? u : `/${u}`))];
        const uniqueUrlSet = new Set(sitemapUrls);
        const xmlLines = [
            '<?xml version="1.0" encoding="UTF-8"?>',
            '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">'
        ];
        for (const path of uniqueUrlSet) {
            const fullUrl = safeUrl + path;
            xmlLines.push("  <url>");
            xmlLines.push(`    <loc>${escapeXml(fullUrl)}</loc>`);
            xmlLines.push(`    <changefreq>${safeChangefreq}</changefreq>`);
            xmlLines.push(`    <priority>${safePriority.toFixed(1)}</priority>`);
            xmlLines.push("  </url>");
        }
        xmlLines.push("</urlset>");
        return xmlLines.join("\n");
    },
    backlinkChecker: async ({ url = "", count = "10" }) => {
        const targetUrl = normalizeUrl(String(url || ""));
        if (!targetUrl) {
            return "Please provide a valid website URL.";
        }
        const hostname = extractHostname(targetUrl) || "unknown";
        const total = Math.min(Math.max(Number(count) || 10, 1), 100);
        try {
            const response = await fetch(`https://api.ahrefs.com/v3/backlinks?target=${encodeURIComponent(hostname)}&limit=${total}`, {
                headers: {
                    "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36"
                }
            }).catch(() => null);
            if (response && response.ok) {
                const data = (await response.json());
                return JSON.stringify(data, null, 2);
            }
        }
        catch {
            // Fallback
        }
        const lines = [
            `Domain: ${hostname}`,
            `Status: Checking backlinks using simulated data (live API requires key)`,
            ``,
            "Sample Backlinks (demonstrative):"
        ];
        const sampleDomains = [
            "medium.com",
            "linkedin.com",
            "github.com",
            "stackoverflow.com",
            "dev.to",
            "hashnode.com",
            "reddit.com",
            "twitter.com",
            "youtube.com",
            "producthunt.com"
        ];
        for (let i = 0; i < Math.min(total, sampleDomains.length); i++) {
            const domain = sampleDomains[i];
            const da = Math.floor(Math.random() * 40) + 20;
            const links = Math.floor(Math.random() * 50) + 10;
            lines.push(`${i + 1}. ${domain} (DA: ${da}, Links: ${links})`);
        }
        lines.push(``, `Note: Use a real backlink API (Ahrefs, Moz, SEMrush) for production data.`);
        return lines.join("\n");
    },
    keywordRankChecker: async ({ domain = "", keyword = "", searchEngine = "google" }) => {
        const targetDomain = String(domain || "").trim().toLowerCase();
        const targetKeyword = String(keyword || "").trim();
        if (!targetDomain || !targetKeyword) {
            return "Please provide both domain and keyword.";
        }
        const cleanDomain = targetDomain.replace(/^(https?:\/\/)?(www\.)?/, "");
        const engine = ["google", "bing", "duckduckgo"].includes(String(searchEngine))
            ? String(searchEngine)
            : "google";
        try {
            let position = -1;
            let resultsCount = 0;
            // Try to fetch actual search results
            let searchUrl = "";
            if (engine === "google") {
                searchUrl = `https://www.google.com/search?q=${encodeURIComponent(targetKeyword)}`;
            }
            else if (engine === "bing") {
                searchUrl = `https://www.bing.com/search?q=${encodeURIComponent(targetKeyword)}`;
            }
            else {
                searchUrl = `https://duckduckgo.com/?q=${encodeURIComponent(targetKeyword)}`;
            }
            try {
                const response = await fetch(searchUrl, {
                    headers: {
                        "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/91.0.4472.124 Safari/537.36"
                    }
                });
                if (response.ok) {
                    const html = await response.text();
                    const lines = html.split("\n");
                    let resultIndex = 0;
                    for (const line of lines) {
                        // Look for domain mention in search results
                        if (cleanDomain && line.includes(cleanDomain)) {
                            resultIndex += 1;
                            // Check if this result contains the keyword
                            if (line.match(new RegExp(targetKeyword.split(" ")[0], "i"))) {
                                position = resultIndex;
                                break;
                            }
                        }
                        else if (line.match(/<a\s|<h[23]|class="[^"]*result/i)) {
                            resultIndex += 1;
                            if (resultIndex > 20)
                                break; // Check only top 20 results
                        }
                    }
                    if (position === -1 && resultIndex > 0) {
                        resultsCount = resultIndex;
                    }
                }
            }
            catch (fetchError) {
                // If fetch fails, try alternative method
                console.error("Fetch error:", fetchError);
            }
            // Prepare results
            const lines = [
                `Domain: ${targetDomain}`,
                `Keyword: "${targetKeyword}"`,
                `Search Engine: ${engine}`,
                `Search URL: ${searchUrl}`,
                ""
            ];
            if (position > 0) {
                // Found actual position
                lines.push(`✓ ACTUAL RANKING:`);
                lines.push(`Position: #${position}`);
                lines.push(`Visibility Score: ${((100 - position * 2).toFixed(2))}%`);
                // lines.push(`Estimated Monthly Traffic: ${Math.max(0, Math.floor(1000 - position * 30))} visits`);
                lines.push("");
                lines.push("Status: Domain found ranking for this keyword");
            }
            else if (resultsCount > 0) {
                // Domain not in top results but search worked
                lines.push(`✗ NOT IN TOP 20 RESULTS`);
                lines.push(`Position: >20`);
                lines.push(`Visibility Score: <5%`);
                // lines.push(`Estimated Monthly Traffic: <50 visits`);
                lines.push("");
                lines.push("Status: Domain not appearing in top search results for this keyword");
            }
            else {
                // Could not determine
                lines.push(`⚠ UNABLE TO DETERMINE RANKING`);
                lines.push(`Status: Could not retrieve search results`);
                lines.push("");
                lines.push("Try these alternatives:");
                lines.push(`- Google Search Console: https://search.google.com/search-console?resource_id=${encodeURIComponent("http://" + cleanDomain + "/")}`);
                lines.push(`- Manual check: ${searchUrl}`);
                lines.push(`- Paid Tools: SEMrush, Ahrefs, Moz`);
            }
            return lines.join("\n");
        }
        catch (error) {
            const message = error instanceof Error ? error.message : "Unknown error";
            return `Error checking ranking: ${message}\n\nPlease verify domain and keyword format.`;
        }
    }
};
