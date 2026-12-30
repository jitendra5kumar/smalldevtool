"use client";

import { useEffect, useRef, useState } from "react";
import { Check, Download, RotateCcw } from "lucide-react";

const presets = [
  { label: "Transparent", value: "" },
  { label: "White", value: "#ffffff" },
  { label: "Black", value: "#000000" },
  { label: "Light blue", value: "#cfe5ff" }
];

/** The grid that image editors show behind transparent areas. */
const checkerboard = { background: "repeating-conic-gradient(#dbe2ea 0% 25%, #ffffff 0% 50%) 0 0 / 20px 20px" };

export default function CutoutResult({ value, onStartOver }: { value: string; onStartOver: () => void }) {
  const imageRef = useRef<HTMLImageElement>(null);
  const [background, setBackground] = useState("");
  const [custom, setCustom] = useState("#ff7502");
  const [size, setSize] = useState("");
  const [error, setError] = useState("");

  useEffect(() => setBackground(""), [value]);

  async function download(type: "image/png" | "image/jpeg") {
    const image = imageRef.current;
    if (!image) return;
    setError("");
    const canvas = document.createElement("canvas");
    canvas.width = image.naturalWidth;
    canvas.height = image.naturalHeight;
    const context = canvas.getContext("2d");
    const fill = background || (type === "image/jpeg" ? "#ffffff" : "");
    if (context && fill) {
      context.fillStyle = fill;
      context.fillRect(0, 0, canvas.width, canvas.height);
    }
    context?.drawImage(image, 0, 0);
    const blob = await new Promise<Blob | null>((resolve) => canvas.toBlob(resolve, type, 0.94));
    if (!blob) {
      setError("Your browser could not save the image. Try another browser.");
      return;
    }
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `background-removed.${type === "image/png" ? "png" : "jpg"}`;
    link.click();
    setTimeout(() => URL.revokeObjectURL(url), 10_000);
  }

  return (
    <section className="rounded-xl border border-slate-300 bg-white p-4 sm:p-5">
      <h2 className="text-lg font-semibold text-ink">Your cut-out is ready</h2>
      <p className="mt-1 text-sm text-slate-600">
        {size && `${size} px. `}
        {background ? "The colour is part of the download." : "The grid marks transparent areas. It is not part of the download."}
      </p>

      <div className="my-4 overflow-hidden rounded-xl border border-slate-200" style={background ? { background } : checkerboard}>
        <img
          ref={imageRef}
          src={value}
          alt="Your photo without its background"
          onLoad={(event) => setSize(`${event.currentTarget.naturalWidth} x ${event.currentTarget.naturalHeight}`)}
          className="mx-auto block max-h-[480px] w-auto max-w-full"
        />
      </div>

      <fieldset>
        <legend className="mb-2 text-sm font-semibold text-ink">Background</legend>
        <div className="flex flex-wrap items-center gap-2">
          {presets.map((preset) => (
            <button
              key={preset.label}
              type="button"
              aria-pressed={background === preset.value}
              onClick={() => setBackground(preset.value)}
              className={`inline-flex h-11 items-center gap-2 rounded-lg border px-3 text-sm font-medium text-ink ${
                background === preset.value ? "border-ink bg-brand-soft" : "border-slate-300 hover:border-ink"
              }`}
            >
              <span
                className="h-5 w-5 rounded border border-slate-300"
                style={preset.value ? { background: preset.value } : { ...checkerboard, backgroundSize: "10px 10px" }}
                aria-hidden="true"
              />
              {preset.label}
              {background === preset.value && <Check className="h-4 w-4" aria-hidden="true" />}
            </button>
          ))}
          <label
            className={`inline-flex h-11 cursor-pointer items-center gap-2 rounded-lg border px-3 text-sm font-medium text-ink ${
              background === custom ? "border-ink bg-brand-soft" : "border-slate-300 hover:border-ink"
            }`}
          >
            <input
              type="color"
              value={custom}
              onClick={() => setBackground(custom)}
              onChange={(event) => {
                setCustom(event.target.value);
                setBackground(event.target.value);
              }}
              className="h-6 w-6 cursor-pointer border-0 bg-transparent p-0"
            />
            Own colour
          </label>
        </div>
      </fieldset>

      <div className="mt-5 flex flex-wrap items-center gap-2">
        <button type="button" className="btn-primary" onClick={() => void download("image/png")}>
          <Download className="h-4 w-4" aria-hidden="true" />
          Download PNG
        </button>
        {background && (
          <button type="button" className="btn-secondary" onClick={() => void download("image/jpeg")}>
            <Download className="h-4 w-4" aria-hidden="true" />
            Download JPG
          </button>
        )}
        <button type="button" className="btn-secondary" onClick={onStartOver}>
          <RotateCcw className="h-4 w-4" aria-hidden="true" />
          Start over
        </button>
      </div>
      {error && <p role="alert" className="mt-3 text-sm text-red-700">{error}</p>}
    </section>
  );
}
