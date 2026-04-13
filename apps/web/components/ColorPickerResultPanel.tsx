"use client";

import { Copy, Download } from "lucide-react";
import { useState } from "react";

interface ColorPickerResult {
  hex: string;
  rgb: string;
  hsl: string;
  shades: {
    darker: string;
    dark: string;
    base: string;
    light: string;
    lighter: string;
  };
  harmonies: Record<string, string[]>;
  gradients: {
    custom: {
      type: string;
      angle: number;
      from: string;
      to: string;
      css: string;
    };
    presets: Array<{
      name: string;
      css: string;
    }>;
  };
  allColors: string[];
}

export default function ColorPickerResultPanel({
  data,
  onStartOver,
}: {
  data: ColorPickerResult;
  onStartOver: () => void;
}) {
  const [copied, setCopied] = useState<string | null>(null);

  const copyToClipboard = (text: string, label: string) => {
    navigator.clipboard.writeText(text);
    setCopied(label);
    setTimeout(() => setCopied(null), 2000);
  };

  const downloadJSON = () => {
    const element = document.createElement("a");
    element.setAttribute(
      "href",
      "data:text/plain;charset=utf-8," + encodeURIComponent(JSON.stringify(data, null, 2))
    );
    element.setAttribute("download", "color-palette.json");
    element.style.display = "none";
    document.body.appendChild(element);
    element.click();
    document.body.removeChild(element);
  };

  return (
    <div className="space-y-6 rounded-2xl border border-slate-200 bg-white p-6 shadow-md">
      {/* Main Color Display */}
      <div className="space-y-3">
        <h3 className="text-sm font-semibold uppercase tracking-wide text-slate-500">
          Base Color
        </h3>
        <div className="flex gap-4">
          <div
            className="h-24 w-24 rounded-xl border-2 border-slate-200 shadow-md"
            style={{ backgroundColor: data.hex }}
          />
          <div className="flex flex-col gap-2">
            <div className="space-y-1">
              <p className="text-xs text-slate-500">HEX</p>
              <div className="flex items-center gap-2">
                <code className="rounded bg-slate-100 px-3 py-2 text-sm font-mono font-semibold">
                  {data.hex}
                </code>
                <button
                  onClick={() => copyToClipboard(data.hex, "hex")}
                  className="rounded p-2 hover:bg-slate-100"
                  title="Copy HEX"
                >
                  <Copy
                    className={`h-4 w-4 ${
                      copied === "hex" ? "text-primary" : "text-slate-600"
                    }`}
                  />
                </button>
              </div>
            </div>
            <div className="space-y-1">
              <p className="text-xs text-slate-500">RGB</p>
              <div className="flex items-center gap-2">
                <code className="rounded bg-slate-100 px-3 py-2 text-sm font-mono font-semibold">
                  {data.rgb}
                </code>
                <button
                  onClick={() => copyToClipboard(data.rgb, "rgb")}
                  className="rounded p-2 hover:bg-slate-100"
                  title="Copy RGB"
                >
                  <Copy
                    className={`h-4 w-4 ${
                      copied === "rgb" ? "text-primary" : "text-slate-600"
                    }`}
                  />
                </button>
              </div>
            </div>
            <div className="space-y-1">
              <p className="text-xs text-slate-500">HSL</p>
              <div className="flex items-center gap-2">
                <code className="rounded bg-slate-100 px-3 py-2 text-sm font-mono font-semibold">
                  {data.hsl}
                </code>
                <button
                  onClick={() => copyToClipboard(data.hsl, "hsl")}
                  className="rounded p-2 hover:bg-slate-100"
                  title="Copy HSL"
                >
                  <Copy
                    className={`h-4 w-4 ${
                      copied === "hsl" ? "text-primary" : "text-slate-600"
                    }`}
                  />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Shades */}
      <div className="space-y-3">
        <h3 className="text-sm font-semibold uppercase tracking-wide text-slate-500">
          Color Shades
        </h3>
        <div className="grid gap-2 sm:grid-cols-5">
          {Object.entries(data.shades).map(([name, color]) => (
            <button
              key={name}
              onClick={() => copyToClipboard(color, `shade-${name}`)}
              className="group space-y-2 rounded-lg p-2 transition hover:bg-slate-50"
              title={`Copy ${name} color`}
            >
              <div
                className="h-16 w-full rounded-lg border border-slate-200 shadow-sm transition group-hover:shadow-md"
                style={{ backgroundColor: color }}
              />
              <p className="text-xs font-medium capitalize text-slate-600 group-hover:text-slate-900">
                {name}
              </p>
              <code className="block text-xs font-mono text-slate-500">{color}</code>
            </button>
          ))}
        </div>
      </div>

      {/* Harmonies */}
      <div className="space-y-3">
        <h3 className="text-sm font-semibold uppercase tracking-wide text-slate-500">
          Color Harmonies
        </h3>
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {Object.entries(data.harmonies).map(([harmonyName, colors]) => (
            <div
              key={harmonyName}
              className="space-y-2 rounded-lg border border-slate-200 bg-slate-50 p-3"
            >
              <p className="text-xs font-semibold capitalize text-slate-700">
                {harmonyName}
              </p>
              <div className="flex gap-2">
                {colors.map((color, idx) => (
                  <button
                    key={idx}
                    onClick={() => copyToClipboard(color, `harmony-${harmonyName}-${idx}`)}
                    className="group flex-1 space-y-1 rounded transition hover:bg-white hover:p-2"
                    title={`Copy ${color}`}
                  >
                    <div
                      className="h-12 w-full rounded border border-slate-300 transition group-hover:shadow-md"
                      style={{ backgroundColor: color }}
                    />
                    <code className="block text-xs font-mono text-slate-500">
                      {color}
                    </code>
                  </button>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Gradients */}
      <div className="space-y-3">
        <h3 className="text-sm font-semibold uppercase tracking-wide text-slate-500">
          Gradient Presets
        </h3>
        <div className="grid gap-3 md:grid-cols-2">
          {/* Custom Gradient */}
          <div className="space-y-2 rounded-lg border border-slate-200 bg-slate-50 p-3">
            <p className="text-xs font-semibold text-slate-700">Custom Gradient</p>
            <div
              className="h-32 rounded-lg border border-slate-300 shadow-sm"
              style={{ backgroundImage: data.gradients.custom.css }}
            />
            <div className="space-y-1 text-xs">
              <p className="text-slate-600">
                <span className="font-semibold">Type:</span> {data.gradients.custom.type}
              </p>
              <p className="text-slate-600">
                <span className="font-semibold">Angle:</span> {data.gradients.custom.angle}°
              </p>
            </div>
            <button
              onClick={() =>
                copyToClipboard(data.gradients.custom.css, "custom-gradient")
              }
              className="w-full rounded bg-white px-2 py-1 text-xs font-medium text-slate-700 transition hover:bg-slate-100"
            >
              {copied === "custom-gradient" ? "Copied!" : "Copy CSS"}
            </button>
          </div>

          {/* Preset Gradients */}
          {data.gradients.presets.map((preset, idx) => (
            <div key={idx} className="space-y-2 rounded-lg border border-slate-200 bg-slate-50 p-3">
              <p className="text-xs font-semibold text-slate-700">{preset.name}</p>
              <div
                className="h-32 rounded-lg border border-slate-300 shadow-sm"
                style={{ backgroundImage: preset.css }}
              />
              <button
                onClick={() =>
                  copyToClipboard(preset.css, `preset-gradient-${idx}`)
                }
                className="w-full rounded bg-white px-2 py-1 text-xs font-medium text-slate-700 transition hover:bg-slate-100"
              >
                {copied === `preset-gradient-${idx}` ? "Copied!" : "Copy CSS"}
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* All Colors Grid */}
      <div className="space-y-3">
        <h3 className="text-sm font-semibold uppercase tracking-wide text-slate-500">
          All Colors
        </h3>
        <div className="grid gap-2 sm:grid-cols-8 lg:grid-cols-12">
          {data.allColors.map((color) => (
            <button
              key={color}
              onClick={() => copyToClipboard(color, `color-${color}`)}
              className="group relative"
              title={`Copy ${color}`}
            >
              <div
                className="h-8 w-full rounded border border-slate-300 transition hover:shadow-md"
                style={{ backgroundColor: color }}
              />
              <span className="absolute -bottom-5 left-1/2 -translate-x-1/2 text-xs font-mono text-slate-500 opacity-0 transition group-hover:opacity-100">
                {color}
              </span>
            </button>
          ))}
        </div>
      </div>

      {/* Action Buttons */}
      <div className="flex flex-wrap gap-3 border-t border-slate-200 pt-6">
        <button
          onClick={downloadJSON}
          className="inline-flex items-center gap-2 rounded-lg bg-slate-100 px-4 py-2 text-sm font-semibold text-slate-700 transition hover:bg-slate-200"
        >
          <Download className="h-4 w-4" />
          Download JSON
        </button>
        <button
          onClick={onStartOver}
          className="inline-flex items-center gap-2 rounded-lg border border-slate-200 px-4 py-2 text-sm font-semibold text-slate-700 transition hover:bg-slate-50"
        >
          Start Over
        </button>
      </div>
    </div>
  );
}
