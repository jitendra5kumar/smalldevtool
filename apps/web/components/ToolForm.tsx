"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import type { ChangeEvent, FormEvent, MouseEvent, PointerEvent } from "react";
import { generateToolResult } from "@/lib/api";
import { getProcessingNote, isBrowserOnly, isLive } from "@/lib/processing";
import { ToolConfig } from "@/lib/types";
import { Info, ShieldCheck } from "lucide-react";
import LoadingSpinner from "./LoadingSpinner";
import FileUploader from "./FileUploader";
import ResultPanel from "./ResultPanel";
import CustomSelect from "./CustomSelect";
import ToolFormSkeleton from "./ToolFormSkeleton";

import dynamic from "next/dynamic";

// Only the page of each tool needs these, so the other tool pages do not download them.
const ColorPickerResultPanel = dynamic(() => import("./ColorPickerResultPanel"));
const CutoutResult = dynamic(() => import("./CutoutResult"));
const PasswordGenerator = dynamic(() => import("./PasswordGenerator"));
const InvoiceBuilder = dynamic(() => import("./InvoiceBuilder"), { ssr: false, loading: () => <ToolFormSkeleton /> });
const ResumeBuilder = dynamic(() => import("./ResumeBuilder"), { ssr: false, loading: () => <ToolFormSkeleton /> });
const PdfInteractiveEditor = dynamic(
  () => import("./PdfInteractiveEditor"),
  { ssr: false }
)

type CropRect = {
  x: number;
  y: number;
  width: number;
  height: number;
};

type FileField = ToolConfig["inputFields"][number];

// The server accepts requests up to 4.5 MB, which leaves about 3.3 MB for a file after encoding.
const SERVER_FILE_LIMIT_BYTES = 3_300_000;

function ProcessingNote({ slug }: { slug: string }) {
  const note = getProcessingNote(slug);
  const Icon = note.inBrowser ? ShieldCheck : Info;
  return (
    <p className="mt-5 flex items-start gap-2 text-sm leading-6 text-slate-600">
      <Icon className="mt-1 h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
      <span>
        {note.text}{" "}
        <a href="/privacy" className="font-semibold text-primary hover:underline">
          Privacy details
        </a>
      </span>
    </p>
  );
}

function startValues(tool: ToolConfig) {
  return Object.fromEntries(tool.inputFields.filter((field) => field.defaultValue).map((field) => [field.name, field.defaultValue!]));
}

export default function ToolForm({ tool }: { tool: ToolConfig }) {
  const isImageCropper = tool.slug === "image-cropper";
  const isImageColorPicker = tool.slug === "image-color-picker";
  const isFrontendColorPicker = tool.slug === "color-picker-tool";
  const isOnlinePdfEditor = tool.slug === "online-pdf-editor";
  const isPasswordGenerator = tool.slug === "password-generator";
  const [formState, setFormState] = useState<Record<string, string>>(() => startValues(tool));
  const [fileNames, setFileNames] = useState<Record<string, string>>({});
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [result, setResult] = useState<string>("");
  const [colorPickerResult, setColorPickerResult] = useState<any>(null);
  const [pickerBaseColor, setPickerBaseColor] = useState("#1C2629");
  const [pickerToColor, setPickerToColor] = useState("#22D3EE");
  const [pickerTarget, setPickerTarget] = useState<"base" | "end">("base");
  const [pickerHarmony, setPickerHarmony] = useState("analogous");
  const [pickerGradientType, setPickerGradientType] = useState("linear");
  const [pickerAngle, setPickerAngle] = useState(132);
  const [cropRect, setCropRect] = useState<CropRect | null>(null);
  const [dragStart, setDragStart] = useState<{ x: number; y: number } | null>(null);
  const [imageMetrics, setImageMetrics] = useState<{
    naturalWidth: number;
    naturalHeight: number;
    displayWidth: number;
    displayHeight: number;
  } | null>(null);
  const [pickedPoint, setPickedPoint] = useState<{ x: number; y: number } | null>(null);
  const [pickedColor, setPickedColor] = useState<{
    hex: string;
    rgb: string;
    hsl: string;
    alpha: string;
  } | null>(null);
  const cropContainerRef = useRef<HTMLDivElement | null>(null);
  const colorPickerContainerRef = useRef<HTMLDivElement | null>(null);
  const colorCanvasRef = useRef<HTMLCanvasElement | null>(null);

  function clamp(value: number, min: number, max: number) {
    return Math.min(max, Math.max(min, value));
  }

  function rgbToHex(r: number, g: number, b: number) {
    const toHex = (v: number) => Math.max(0, Math.min(255, v)).toString(16).padStart(2, "0").toUpperCase();
    return `#${toHex(r)}${toHex(g)}${toHex(b)}`;
  }

  function rgbToHsl(r: number, g: number, b: number) {
    const rn = r / 255;
    const gn = g / 255;
    const bn = b / 255;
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
    return `${Math.round((h + 360) % 360)}, ${Math.round(s * 100)}%, ${Math.round(l * 100)}%`;
  }

  function normalizeHex(input: string) {
    const raw = String(input || "").trim().replace(/^#/, "");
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

    return "#1C2629";
  }

  function hexToRgb(hex: string): [number, number, number] {
    const normalized = normalizeHex(hex).slice(1);
    return [
      parseInt(normalized.slice(0, 2), 16),
      parseInt(normalized.slice(2, 4), 16),
      parseInt(normalized.slice(4, 6), 16)
    ];
  }

  function hslTupleFromRgb(r: number, g: number, b: number): [number, number, number] {
    const rn = r / 255;
    const gn = g / 255;
    const bn = b / 255;
    const max = Math.max(rn, gn, bn);
    const min = Math.min(rn, gn, bn);
    const delta = max - min;

    let h = 0;
    const l = (max + min) / 2;
    const s = delta === 0 ? 0 : delta / (1 - Math.abs(2 * l - 1));

    if (delta !== 0) {
      if (max === rn) {
        h = 60 * (((gn - bn) / delta) % 6);
      } else if (max === gn) {
        h = 60 * ((bn - rn) / delta + 2);
      } else {
        h = 60 * ((rn - gn) / delta + 4);
      }
    }

    if (h < 0) h += 360;
    return [Math.round(h), Math.round(s * 100), Math.round(l * 100)];
  }

  function hslToHex(h: number, s: number, l: number) {
    const hue = ((h % 360) + 360) % 360;
    const sat = clamp(s, 0, 100) / 100;
    const light = clamp(l, 0, 100) / 100;
    const c = (1 - Math.abs(2 * light - 1)) * sat;
    const x = c * (1 - Math.abs(((hue / 60) % 2) - 1));
    const m = light - c / 2;

    let rp = 0;
    let gp = 0;
    let bp = 0;

    if (hue < 60) {
      rp = c;
      gp = x;
    } else if (hue < 120) {
      rp = x;
      gp = c;
    } else if (hue < 180) {
      gp = c;
      bp = x;
    } else if (hue < 240) {
      gp = x;
      bp = c;
    } else if (hue < 300) {
      rp = x;
      bp = c;
    } else {
      rp = c;
      bp = x;
    }

    const rr = Math.round((rp + m) * 255);
    const gg = Math.round((gp + m) * 255);
    const bb = Math.round((bp + m) * 255);
    return rgbToHex(rr, gg, bb);
  }

  function buildGradientCss(type: string, from: string, to: string, angle: number) {
    const safeType = ["linear", "radial", "conic"].includes(type) ? type : "linear";
    const safeAngle = clamp(Math.round(angle), 0, 360);

    if (safeType === "radial") {
      return `radial-gradient(circle at 50% 50%, ${from} 0%, ${to} 100%)`;
    }

    if (safeType === "conic") {
      return `conic-gradient(from ${safeAngle}deg at 50% 50%, ${from}, ${to}, ${from})`;
    }

    return `linear-gradient(${safeAngle}deg, ${from} 0%, ${to} 100%)`;
  }

  function buildFrontendColorPickerPayload() {
    const baseHex = normalizeHex(pickerBaseColor);
    const endHex = normalizeHex(pickerToColor);
    const [r, g, b] = hexToRgb(baseHex);
    const [h, s, l] = hslTupleFromRgb(r, g, b);

    const shades = {
      darker: hslToHex(h, s, clamp(l - 18, 8, 92)),
      dark: hslToHex(h, s, clamp(l - 10, 8, 92)),
      base: baseHex,
      light: hslToHex(h, s, clamp(l + 10, 8, 92)),
      lighter: hslToHex(h, s, clamp(l + 18, 8, 92))
    };

    const harmonies: Record<string, string[]> = {
      analogous: [hslToHex(h - 30, s, l), baseHex, hslToHex(h + 30, s, l)],
      monochromatic: [hslToHex(h, clamp(s - 12, 8, 100), clamp(l - 14, 8, 92)), baseHex, hslToHex(h, clamp(s + 4, 8, 100), clamp(l + 16, 8, 92))],
      complementary: [baseHex, hslToHex(h + 180, s, l)],
      triadic: [baseHex, hslToHex(h + 120, s, l), hslToHex(h + 240, s, l)],
      tetradic: [baseHex, hslToHex(h + 90, s, l), hslToHex(h + 180, s, l), hslToHex(h + 270, s, l)]
    };

    const harmonyColors = harmonies[pickerHarmony] || harmonies.analogous;
    const customCss = buildGradientCss(pickerGradientType, baseHex, endHex, pickerAngle);

    const allColors = Array.from(new Set([
      ...Object.values(shades),
      ...harmonyColors,
      endHex
    ]));

    return {
      hex: baseHex,
      rgb: `rgb(${r}, ${g}, ${b})`,
      hsl: `hsl(${h}, ${s}%, ${l}%)`,
      shades,
      harmonies,
      gradients: {
        custom: {
          type: pickerGradientType,
          angle: pickerAngle,
          from: baseHex,
          to: endHex,
          css: customCss
        },
        presets: [
          { name: "Deep Sea", css: buildGradientCss("linear", shades.dark, endHex, 135) },
          { name: "Aurora", css: buildGradientCss("conic", baseHex, hslToHex(h + 170, clamp(s + 10, 12, 100), clamp(l + 6, 12, 88)), 170) },
          { name: "Fog Glow", css: buildGradientCss("radial", shades.lighter, shades.dark, 0) }
        ]
      },
      allColors
    };
  }

  const quickSpectrumColors = [
    "#EF4444", "#F97316", "#F59E0B", "#EAB308", "#84CC16", "#22C55E", "#14B8A6", "#06B6D4",
    "#0EA5E9", "#3B82F6", "#6366F1", "#8B5CF6", "#A855F7", "#D946EF", "#EC4899", "#F43F5E",
    "#111827", "#334155", "#64748B", "#94A3B8", "#CBD5E1", "#E2E8F0", "#F8FAFC", "#FFFFFF"
  ];

  const pickerPreview = isFrontendColorPicker ? buildFrontendColorPickerPayload() : null;
  const pickerSwatches = pickerPreview
    ? Array.from(new Set([...quickSpectrumColors, ...pickerPreview.allColors]))
    : quickSpectrumColors;

  useEffect(() => {
    if (!isFrontendColorPicker) return;
    const payload = buildFrontendColorPickerPayload();
    setColorPickerResult(payload);
    setResult(JSON.stringify(payload, null, 2));
  }, [isFrontendColorPicker, pickerBaseColor, pickerToColor, pickerHarmony, pickerGradientType, pickerAngle]);



  function syncCropToForm(rect: CropRect) {
    if (!imageMetrics) return;

    const scaleX = imageMetrics.naturalWidth / Math.max(1, imageMetrics.displayWidth);
    const scaleY = imageMetrics.naturalHeight / Math.max(1, imageMetrics.displayHeight);

    const x = Math.max(0, Math.round(rect.x * scaleX));
    const y = Math.max(0, Math.round(rect.y * scaleY));
    const width = Math.max(1, Math.round(rect.width * scaleX));
    const height = Math.max(1, Math.round(rect.height * scaleY));

    setFormState((prev) => ({
      ...prev,
      x: String(x),
      y: String(y),
      width: String(width),
      height: String(height)
    }));
  }

  function pointFromPointer(event: PointerEvent<HTMLDivElement>) {
    const target = cropContainerRef.current;
    if (!target) return { x: 0, y: 0 };

    const rect = target.getBoundingClientRect();
    return {
      x: clamp(event.clientX - rect.left, 0, rect.width),
      y: clamp(event.clientY - rect.top, 0, rect.height)
    };
  }

  function onCropPointerDown(event: PointerEvent<HTMLDivElement>) {
    if (!isImageCropper || !formState.imageData) return;

    event.currentTarget.setPointerCapture(event.pointerId);
    const point = pointFromPointer(event);
    setDragStart(point);
    setCropRect({ x: point.x, y: point.y, width: 0, height: 0 });
  }

  function onCropPointerMove(event: PointerEvent<HTMLDivElement>) {
    if (!dragStart) return;

    const point = pointFromPointer(event);
    const x = Math.min(dragStart.x, point.x);
    const y = Math.min(dragStart.y, point.y);
    const width = Math.abs(point.x - dragStart.x);
    const height = Math.abs(point.y - dragStart.y);

    setCropRect({ x, y, width, height });
  }

  function onCropPointerUp() {
    if (!cropRect || cropRect.width < 2 || cropRect.height < 2) {
      setDragStart(null);
      return;
    }

    setDragStart(null);
    syncCropToForm(cropRect);
  }

  function onColorPickerClick(event: MouseEvent<HTMLDivElement>) {
    if (!isImageColorPicker || !formState.imageData || !imageMetrics) return;

    const target = colorPickerContainerRef.current;
    const canvas = colorCanvasRef.current;
    if (!target || !canvas) return;

    const rect = target.getBoundingClientRect();
    const displayX = clamp(event.clientX - rect.left, 0, rect.width);
    const displayY = clamp(event.clientY - rect.top, 0, rect.height);

    const scaleX = imageMetrics.naturalWidth / Math.max(1, imageMetrics.displayWidth);
    const scaleY = imageMetrics.naturalHeight / Math.max(1, imageMetrics.displayHeight);
    const pixelX = Math.max(0, Math.min(imageMetrics.naturalWidth - 1, Math.round(displayX * scaleX)));
    const pixelY = Math.max(0, Math.min(imageMetrics.naturalHeight - 1, Math.round(displayY * scaleY)));

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const pixel = ctx.getImageData(pixelX, pixelY, 1, 1).data;
    const r = pixel[0] || 0;
    const g = pixel[1] || 0;
    const b = pixel[2] || 0;
    const a = pixel[3] ?? 255;

    setPickedPoint({ x: displayX, y: displayY });
    setPickedColor({
      hex: rgbToHex(r, g, b),
      rgb: `${r}, ${g}, ${b}`,
      hsl: rgbToHsl(r, g, b),
      alpha: (a / 255).toFixed(2)
    });

    setFormState((prev) => ({
      ...prev,
      x: String(pixelX),
      y: String(pixelY)
    }));
  }

  async function fileToDataUrl(file: File) {
    return new Promise<string>((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => {
        if (typeof reader.result === "string") {
          resolve(reader.result);
        } else {
          reject(new Error("Unable to read file content."));
        }
      };
      reader.onerror = () => reject(new Error("Unable to read file content."));
      reader.readAsDataURL(file);
    });
  }

  function fileMatchesAccept(file: File, accept?: string) {
    if (!accept || !accept.trim()) return true;

    const tokens = accept.split(",").map((item) => item.trim().toLowerCase()).filter(Boolean);
    if (!tokens.length) return true;

    const fileType = String(file.type || "").toLowerCase();
    const lowerName = file.name.toLowerCase();

    return tokens.some((token) => {
      if (token.startsWith(".")) return lowerName.endsWith(token);
      if (token.endsWith("/*")) return fileType.startsWith(token.slice(0, -1));
      return fileType === token;
    });
  }

  const handlesLargeFiles = isBrowserOnly(tool.slug) || tool.slug === "image-background-remover";

  /** Looks at the content, because a renamed file still has the wrong content. */
  async function hasExpectedContent(file: File, accept?: string) {
    if (!accept?.includes("pdf")) return true;
    const start = new TextDecoder("latin1").decode(await file.slice(0, 1024).arrayBuffer());
    return start.includes("%PDF-");
  }

  async function handleFileSelection(field: FileField, files: File[]): Promise<boolean> {
    const fieldName = field.name;
    runId.current += 1; // A run that is still going belongs to the previous file.
    setResult("");
    setError("");
    if (!files.length) {
      setFormState((prev) => ({ ...prev, [fieldName]: "" }));
      setFileNames((prev) => ({ ...prev, [fieldName]: "" }));
      return true;
    }

    if (files.some((file) => !fileMatchesAccept(file, field.accept))) {
      setError("This file type is not supported here. Check the accepted types under the upload box.");
      return false;
    }

    if (files.some((file) => file.size > (handlesLargeFiles ? 50 * 1024 * 1024 : SERVER_FILE_LIMIT_BYTES))) {
      setError(`Please choose a file smaller than ${handlesLargeFiles ? "50 MB" : "3.3 MB"} for this tool.`);
      return false;
    }

    try {
      for (const file of files) {
        if (await hasExpectedContent(file, field.accept)) continue;
        setError(`${file.name} is not a real PDF file, or it is damaged.`);
        return false;
      }
      const dataUrls = await Promise.all(files.map((file) => fileToDataUrl(file)));
      const fieldValue = field.multiple ? JSON.stringify(dataUrls) : dataUrls[0];
      setFormState((prev) => ({ ...prev, [fieldName]: fieldValue }));
      setFileNames((prev) => ({ ...prev, [fieldName]: files.map((file) => file.name).join(", ") }));

      if (isImageCropper && fieldName === "imageData") {
        const dataUrl = dataUrls[0];
        setCropRect(null);
        setDragStart(null);
        setFormState((prev) => ({
          ...prev,
          imageData: dataUrl,
          x: "0",
          y: "0",
          width: "300",
          height: "300"
        }));
      }

      if (isImageColorPicker && fieldName === "imageData") {
        const dataUrl = dataUrls[0];
        setPickedPoint(null);
        setPickedColor(null);
        setFormState((prev) => ({
          ...prev,
          imageData: dataUrl,
          x: "0",
          y: "0"
        }));
      }
      return true;
    } catch (err) {
      setError(err instanceof Error ? err.message : "The file could not be read.");
      return false;
    }
  }

  const live = isLive(tool.slug);
  const runId = useRef(0);

  const run = useCallback(
    async (input: Record<string, string>) => {
      const id = (runId.current += 1);
      try {
        const data = await generateToolResult(tool.slug, input);
        if (id !== runId.current) return;
        setError("");
        setResult(typeof data.result === "string" ? data.result : JSON.stringify(data.result, null, 2));
      } catch (err) {
        if (id !== runId.current) return;
        setResult("");
        setError(err instanceof Error ? err.message : "Something went wrong. Please try again.");
      }
    },
    [tool.slug]
  );

  // Fast tools answer while the visitor types.
  useEffect(() => {
    if (!live) return;
    if (tool.inputFields.some((field) => field.required && !formState[field.name])) {
      runId.current += 1;
      setResult("");
      setError("");
      return;
    }
    const timer = window.setTimeout(() => void run(formState), 200);
    return () => window.clearTimeout(timer);
  }, [live, formState, run, tool.inputFields]);

  async function onSubmit(event: FormEvent) {
    event.preventDefault();
    setError("");

    const missingField = tool.inputFields.find((field) => field.required && !formState[field.name]);
    if (missingField && !isFrontendColorPicker && !isOnlinePdfEditor) {
      setError(`Please provide ${missingField.label.toLowerCase()}.`);
      return;
    }

    if (isFrontendColorPicker) {
      const payload = buildFrontendColorPickerPayload();
      setColorPickerResult(payload);
      setResult(JSON.stringify(payload, null, 2));
      return;
    }

    if (isOnlinePdfEditor) {
      setError("Use the interactive editor above to edit your PDF.");
      return;
    }

    setLoading(true);
    if (!live) setResult("");
    // Lets the browser paint the busy state before heavy work starts on the same thread.
    await new Promise((resolve) => setTimeout(resolve, 30));
    await run(formState);
    setLoading(false);
  }

  // Password generator is client-side only (no backend call)
  if (isPasswordGenerator || tool.slug === "invoice-generator" || tool.slug === "resume-builder") {
    return (
      <section className="rounded-xl border border-slate-300 p-4 sm:p-6">
        {isPasswordGenerator ? <PasswordGenerator /> : tool.slug === "invoice-generator" ? <InvoiceBuilder /> : <ResumeBuilder />}
        <ProcessingNote slug={tool.slug} />
      </section>
    );
  }

  return (
    <section className="rounded-xl border border-slate-300 p-4 sm:p-6">
      <form className="space-y-5" onSubmit={onSubmit}>
        {isFrontendColorPicker ? (
          <div className="space-y-4">
            <div className="grid gap-4 lg:grid-cols-[1.5fr_1fr]">
              <div className="space-y-4 rounded-xl border border-slate-200 bg-white p-4">
                <div
                  className="h-56 rounded-xl border border-slate-200"
                  style={{ backgroundImage: buildGradientCss("linear", "#FFFFFF", pickerBaseColor, 180) }}
                />

                <div className="space-y-2">
                  <label className="block text-sm font-semibold text-ink">Hue / Gradient Angle</label>
                  <input
                    type="range"
                    min={0}
                    max={360}
                    value={pickerAngle}
                    onChange={(event) => setPickerAngle(clamp(Number(event.target.value) || 0, 0, 360))}
                    className="tool-range"
                  />
                </div>

                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <label className="rounded-lg border border-slate-200 bg-slate-50 p-3 text-sm">
                    Base Color
                    <div className="mt-2 flex items-center gap-2">
                      <input
                        type="color"
                        value={normalizeHex(pickerBaseColor)}
                        onChange={(event) => setPickerBaseColor(event.target.value)}
                        className="h-10 w-14 rounded-lg border border-slate-300 bg-white p-1"
                      />
                      <input
                        type="text"
                        value={pickerBaseColor}
                        onChange={(event) => setPickerBaseColor(event.target.value)}
                        className="tool-input mt-0 py-2 text-sm"
                      />
                    </div>
                  </label>

                  <label className="rounded-lg border border-slate-200 bg-slate-50 p-3 text-sm">
                    End Color
                    <div className="mt-2 flex items-center gap-2">
                      <input
                        type="color"
                        value={normalizeHex(pickerToColor)}
                        onChange={(event) => setPickerToColor(event.target.value)}
                        className="h-10 w-14 rounded-lg border border-slate-300 bg-white p-1"
                      />
                      <input
                        type="text"
                        value={pickerToColor}
                        onChange={(event) => setPickerToColor(event.target.value)}
                        className="tool-input mt-0 py-2 text-sm"
                      />
                    </div>
                  </label>
                </div>

                <div className="rounded-lg border border-slate-200 bg-slate-50 p-3">
                  <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                    <p className="text-sm font-semibold text-ink">All Colors (Click to Pick)</p>
                    <div className="inline-flex rounded-lg border border-slate-300 bg-white p-1 text-xs">
                      <button
                        type="button"
                        onClick={() => setPickerTarget("base")}
                        className={`rounded-md px-2 py-1 ${pickerTarget === "base" ? "bg-slate-900 text-white" : "text-slate-600"}`}
                      >
                        Pick Base
                      </button>
                      <button
                        type="button"
                        onClick={() => setPickerTarget("end")}
                        className={`rounded-md px-2 py-1 ${pickerTarget === "end" ? "bg-slate-900 text-white" : "text-slate-600"}`}
                      >
                        Pick End
                      </button>
                    </div>
                  </div>

                  <div className="grid grid-cols-8 gap-2 sm:grid-cols-10 lg:grid-cols-12">
                    {pickerSwatches.map((swatch) => {
                      const normalizedSwatch = normalizeHex(swatch);
                      const isSelected = pickerTarget === "base"
                        ? normalizeHex(pickerBaseColor) === normalizedSwatch
                        : normalizeHex(pickerToColor) === normalizedSwatch;

                      return (
                        <button
                          key={normalizedSwatch}
                          type="button"
                          onClick={() => {
                            if (pickerTarget === "base") setPickerBaseColor(normalizedSwatch);
                            else setPickerToColor(normalizedSwatch);
                          }}
                          title={normalizedSwatch}
                          aria-label={`Use ${normalizedSwatch}`}
                          className={`h-7 w-full rounded-md border transition hover:scale-105 ${isSelected ? "border-slate-900 ring-2 ring-slate-900/30" : "border-slate-300"}`}
                          style={{ backgroundColor: normalizedSwatch }}
                        />
                      );
                    })}
                  </div>
                </div>
              </div>

              <div className="space-y-3 rounded-xl border border-slate-200 bg-white p-4">
                <label className="tool-label">
                  Choose Harmony
                  <select
                    value={pickerHarmony}
                    onChange={(event) => setPickerHarmony(event.target.value)}
                    className="tool-select"
                  >
                    <option value="analogous">Analogous</option>
                    <option value="monochromatic">Monochromatic</option>
                    <option value="complementary">Complementary</option>
                    <option value="triadic">Triadic</option>
                    <option value="tetradic">Tetradic</option>
                  </select>
                </label>

                <label className="tool-label">
                  Gradient Type
                  <select
                    value={pickerGradientType}
                    onChange={(event) => setPickerGradientType(event.target.value)}
                    className="tool-select"
                  >
                    <option value="linear">Linear</option>
                    <option value="radial">Radial</option>
                    <option value="conic">Conic</option>
                  </select>
                </label>

                <div
                  className="h-56 rounded-xl border border-slate-200 text-center text-3xl font-semibold tracking-wide text-white "
                  style={{ backgroundImage: buildGradientCss(pickerGradientType, normalizeHex(pickerBaseColor), normalizeHex(pickerToColor), pickerAngle) }}
                >
                  <div className="flex h-full items-center justify-center">{normalizeHex(pickerBaseColor).replace("#", "")}</div>
                </div>
              </div>
            </div>
          </div>
        ) : tool.inputFields.map((field) => {
          if (isImageCropper && ["x", "y", "width", "height"].includes(field.name)) {
            return null;
          }

          if (isImageColorPicker && ["x", "y"].includes(field.name)) {
            return null;
          }

          if (field.type === "file") {
            return (
              <div key={field.name}>
                <FileUploader
                  label={field.label}
                  accept={field.accept}
                  required={field.required}
                  multiple={field.multiple}
                  maxMb={handlesLargeFiles ? 50 : 3.3}
                  onFileSelect={(files) => handleFileSelection(field, files)}
                />
              </div>
            );
          }


          return (
            <label key={field.name} className="tool-label">
              {field.label}
              {!field.required && <span className="font-normal text-slate-600"> (optional)</span>}
              {field.type === "textarea" ? (
                <textarea
                  required={field.required}
                  className="tool-textarea"
                  rows={5}
                  placeholder={field.placeholder}
                  value={formState[field.name] || ""}
                  onChange={(event: ChangeEvent<HTMLTextAreaElement>) =>
                    setFormState((prev) => ({ ...prev, [field.name]: event.target.value }))
                  }
                />
              ) : field.type === "select" ? (
                <CustomSelect field={field} fields={tool.inputFields} formState={formState} setFormState={setFormState} />
              ) : (
                <input
                  required={field.required}
                  type={field.type}
                  step={field.type === "number" ? "any" : undefined}
                  className="tool-input"
                  placeholder={field.placeholder}
                  value={formState[field.name] || ""}
                  onChange={(event: ChangeEvent<HTMLInputElement>) =>
                    setFormState((prev) => ({ ...prev, [field.name]: event.target.value }))
                  }
                />
              )}
            </label>
          );
        })}

        {isOnlinePdfEditor && !!formState.pdfData && (
          <PdfInteractiveEditor pdfDataUrl={formState.pdfData} fileName={fileNames.pdfData || "document.pdf"} />
        )}

        {isImageCropper && !!formState.imageData && (
          <div className="space-y-3 rounded-xl bg-slate-50 p-4">
            <p className="text-sm font-semibold text-slate-700">
              Drag on the image with your mouse or finger to select the area to keep
            </p>
            <div
              ref={cropContainerRef}
              className="relative inline-block max-w-full cursor-crosshair touch-none overflow-hidden rounded-lg border border-slate-300 bg-black/5"
              onPointerDown={onCropPointerDown}
              onPointerMove={onCropPointerMove}
              onPointerUp={onCropPointerUp}
              onPointerCancel={onCropPointerUp}
            >
              <img
                src={formState.imageData}
                alt="Crop source preview"
                className="block max-h-[420px] w-auto max-w-full select-none"
                draggable={false}
                onLoad={(event) => {
                  const img = event.currentTarget;
                  setImageMetrics({
                    naturalWidth: img.naturalWidth,
                    naturalHeight: img.naturalHeight,
                    displayWidth: img.clientWidth,
                    displayHeight: img.clientHeight
                  });
                }}
              />

              {cropRect && cropRect.width > 1 && cropRect.height > 1 && (
                <div
                  className="pointer-events-none absolute border-2 border-primary bg-primary/20"
                  style={{
                    left: `${cropRect.x}px`,
                    top: `${cropRect.y}px`,
                    width: `${cropRect.width}px`,
                    height: `${cropRect.height}px`
                  }}
                />
              )}
            </div>

            <p className="text-sm text-slate-600">
              Selected: x={formState.x || "0"}, y={formState.y || "0"}, width={formState.width || "0"}, height={formState.height || "0"}
            </p>
          </div>
        )}

        {isImageColorPicker && !!formState.imageData && (
          <div className="space-y-3 rounded-xl bg-slate-50 p-4">
            <p className="text-sm font-semibold text-slate-700">
              Click anywhere on the image to pick a color
            </p>

            <div
              ref={colorPickerContainerRef}
              className="relative inline-block max-w-full cursor-crosshair overflow-hidden rounded-lg border border-slate-300 bg-black/5"
              onClick={onColorPickerClick}
            >
              <img
                src={formState.imageData}
                alt="Color picker source preview"
                className="block max-h-[420px] w-auto max-w-full select-none"
                draggable={false}
                onLoad={(event) => {
                  const img = event.currentTarget;
                  setImageMetrics({
                    naturalWidth: img.naturalWidth,
                    naturalHeight: img.naturalHeight,
                    displayWidth: img.clientWidth,
                    displayHeight: img.clientHeight
                  });

                  const canvas = colorCanvasRef.current;
                  if (!canvas) return;
                  canvas.width = img.naturalWidth;
                  canvas.height = img.naturalHeight;
                  const ctx = canvas.getContext("2d");
                  if (!ctx) return;
                  ctx.drawImage(img, 0, 0, img.naturalWidth, img.naturalHeight);
                }}
              />

              {pickedPoint && (
                <div
                  className="pointer-events-none absolute h-4 w-4 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-white shadow"
                  style={{
                    left: `${pickedPoint.x}px`,
                    top: `${pickedPoint.y}px`,
                    backgroundColor: pickedColor?.hex || "#ffffff"
                  }}
                />
              )}
            </div>

            <canvas ref={colorCanvasRef} className="hidden" />

            <p className="text-sm text-slate-600">
              Pixel: x={formState.x || "0"}, y={formState.y || "0"}
            </p>

            {pickedColor && (
              <div className="flex flex-wrap items-center gap-3 rounded-lg border border-slate-200 bg-white p-3 text-xs">
                <span className="h-6 w-6 rounded border border-slate-300" style={{ backgroundColor: pickedColor.hex }} />
                <span>HEX: {pickedColor.hex}</span>
                <span>RGB: {pickedColor.rgb}</span>
                <span>HSL: {pickedColor.hsl}</span>
                <span>Alpha: {pickedColor.alpha}</span>
              </div>
            )}
          </div>
        )}

        {!isFrontendColorPicker && !isOnlinePdfEditor && (
          <button
            type="submit"
            disabled={loading}
            className="btn-primary min-w-[8.5rem]"
          >
            {loading ? "Working…" : "Run tool"}
          </button>
        )}
      </form>

      <div className="mt-6 space-y-3">
        {loading && <LoadingSpinner />}
        {error && <p role="alert" className="rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-700">{error}</p>}
        {result && isFrontendColorPicker && colorPickerResult && (
          <ColorPickerResultPanel
            data={colorPickerResult}
            onStartOver={() => {
              setResult("");
              setColorPickerResult(null);
              setError("");
            }}
          />
        )}
        {result && tool.slug === "image-background-remover" && (
          <CutoutResult
            value={result}
            onStartOver={() => {
              setResult("");
              setError("");
            }}
          />
        )}
        {result && !isFrontendColorPicker && tool.slug !== "image-background-remover" && (
          <ResultPanel
            value={result}
            slug={tool.slug}
            onStartOver={() => {
              setResult("");
              setError("");
              if (live) setFormState(startValues(tool));
            }}
          />
        )}
      </div>
      <ProcessingNote slug={tool.slug} />
    </section>
  );
}
