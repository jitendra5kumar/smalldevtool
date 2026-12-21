"use client";

import { useEffect, useState } from "react";
import { Download, RotateCcw, Share2 } from "lucide-react";
import CopyButton from "./CopyButton";

type Props = {
  title?: string;
  value: string;
  onStartOver?: () => void;
};

function isHexColor(candidate: string) {
  return /^#(?:[0-9a-fA-F]{3}|[0-9a-fA-F]{6})$/.test(candidate.trim());
}

function parseHexPalette(text: string): string[] | null {
  try {
    const parsed = JSON.parse(text);
    if (!Array.isArray(parsed) || parsed.length === 0) return null;
    if (!parsed.every((item) => typeof item === "string" && isHexColor(item))) return null;
    return parsed.map((item) => String(item).trim().toUpperCase());
  } catch {
    return null;
  }
}

export default function ResultPanel({ title = "Your file is ready!", value, onStartOver }: Props) {
  const [shareStatus, setShareStatus] = useState("");
  const [pdfPreviewUrl, setPdfPreviewUrl] = useState("");
  const isDataUrl = /^data:[^;]+;base64,/.test(value);
  const dataUrlMime = value.match(/^data:([^;]+);base64,/)?.[1]?.toLowerCase() || "";
  const isImageDataUrl = /^data:image\/[a-zA-Z0-9.+-]+;base64,/.test(value);
  const isPdfDataUrl = /^data:application\/pdf;base64,/.test(value);
  const isAudioDataUrl = /^data:audio\/[a-zA-Z0-9.+-]+;base64,/.test(value);
  const isAudioUrl =
    /^https?:\/\/.+/i.test(value) &&
    /(speech\?|translate_tts|\.mp3(\?|$)|\.wav(\?|$)|\.ogg(\?|$))/i.test(value);
  const isAudioResult = isAudioDataUrl || isAudioUrl;
  const hexPalette = parseHexPalette(value);

  useEffect(() => {
    if (!isPdfDataUrl) {
      setPdfPreviewUrl("");
      return;
    }
    const blob = dataUrlToBlob(value);
    if (!blob) {
      setPdfPreviewUrl(value);
      return;
    }
    const objectUrl = URL.createObjectURL(blob);
    setPdfPreviewUrl(objectUrl);
    return () => URL.revokeObjectURL(objectUrl);
  }, [isPdfDataUrl, value]);

  function dataUrlToBlob(dataUrl: string) {
    const match = dataUrl.match(/^data:([^;]+);base64,(.*)$/s);
    if (!match) return null;
    const mime = match[1] || "application/octet-stream";
    const base64 = match[2] || "";
    const binary = atob(base64);
    const bytes = new Uint8Array(binary.length);
    for (let i = 0; i < binary.length; i += 1) bytes[i] = binary.charCodeAt(i);
    return new Blob([bytes], { type: mime });
  }

  function downloadBlob(blob: Blob, fileName: string) {
    const objectUrl = URL.createObjectURL(blob);
    const anchor = document.createElement("a");
    anchor.href = objectUrl;
    anchor.download = fileName;
    anchor.click();
    URL.revokeObjectURL(objectUrl);
  }

  function downloadResult() {
    if (isImageDataUrl) {
      const imageType = value.slice(5, value.indexOf(";"));
      const extension = imageType.includes("png")
        ? "png"
        : imageType.includes("jpeg") || imageType.includes("jpg")
          ? "jpg"
          : imageType.includes("webp")
            ? "webp"
            : "img";
      const blob = dataUrlToBlob(value);
      if (!blob) return;
      downloadBlob(blob, `tool-result.${extension}`);
      return;
    }

    if (isAudioResult) {
      const anchor = document.createElement("a");
      anchor.href = value;
      anchor.download = "tool-result.mp3";
      anchor.click();
      return;
    }

    if (isDataUrl) {
      const extensionMap: Record<string, string> = {
        "application/pdf": "pdf",
        "application/vnd.openxmlformats-officedocument.wordprocessingml.document": "docx",
        "application/msword": "doc",
        "image/jpeg": "jpg",
        "image/png": "png",
        "text/html": "html",
        "text/plain": "txt"
      };
      const extension = extensionMap[dataUrlMime] || "bin";
      const blob = dataUrlToBlob(value);
      if (!blob) return;
      downloadBlob(blob, `tool-result.${extension}`);
      return;
    }

    const blob = new Blob([value], { type: "text/plain;charset=utf-8" });
    downloadBlob(blob, "tool-result.txt");
  }

  async function shareResult() {
    const sharePayload = {
      title: "Tool result",
      text: "Your generated file is ready."
    };

    try {
      if (navigator.share) {
        await navigator.share(sharePayload);
        setShareStatus("Shared");
      } else {
        const fallbackText = isDataUrl ? window.location.href : value.slice(0, 8000);
        await navigator.clipboard.writeText(fallbackText);
        setShareStatus("Copied");
      }
    } catch {
      setShareStatus("Unable to share");
    }

    setTimeout(() => setShareStatus(""), 1500);
  }

  return (
    <section className="animate-floatIn rounded-2xl border border-slate-200 bg-white p-5 shadow-md">
      <div className="mb-4 flex flex-wrap items-start justify-between gap-3">
        <div>
          <h3 className="text-lg font-semibold text-slate-900">{title}</h3>
          <p className="mt-1 text-sm text-slate-600">Preview your result, then download, share, or start over.</p>
        </div>
        <CopyButton text={value} label={isDataUrl ? "Copy link" : "Copy"} />
      </div>

      <div className="mb-4 rounded-xl border border-slate-200 bg-slate-50 p-3">
        {isImageDataUrl ? (
          <img src={value} alt="Generated result" className="mx-auto h-auto max-h-[420px] w-full rounded-lg border border-slate-200 bg-white object-contain" />
        ) : isPdfDataUrl ? (
          <iframe src={pdfPreviewUrl || value} title="PDF preview" className="h-[520px] w-full rounded-lg border border-slate-200 bg-white" />
        ) : isAudioResult ? (
          <audio key={value} controls className="w-full">
            <source src={value} />
          </audio>
        ) : hexPalette ? (
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
            {hexPalette.map((color) => (
              <div key={color} className="rounded-lg border border-slate-200 bg-white p-2">
                <div className="h-12 rounded border border-slate-200" style={{ backgroundColor: color }} />
                <p className="mt-2 text-center text-xs font-semibold text-slate-700">{color}</p>
              </div>
            ))}
          </div>
        ) : isDataUrl ? (
          <p className="text-sm text-slate-700">
            File generated successfully.
            <br />
            MIME type: {dataUrlMime || "unknown"}
          </p>
        ) : (
          <pre className="max-h-[420px] overflow-auto rounded-lg bg-white p-3 text-sm text-slate-700">{value}</pre>
        )}
      </div>

      <div className="flex flex-wrap items-center gap-2">
        <button
          type="button"
          onClick={downloadResult}
          className="inline-flex items-center gap-2 rounded-lg bg-slate-900 px-4 py-2 text-sm font-semibold text-white transition hover:bg-primary"
        >
          <Download className="h-4 w-4" />
          Download
        </button>
        <button
          type="button"
          onClick={() => void shareResult()}
          className="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-slate-700 transition hover:border-primary/60 hover:text-primary"
        >
          <Share2 className="h-4 w-4" />
          {shareStatus || "Share"}
        </button>
        <button
          type="button"
          onClick={onStartOver}
          className="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-slate-700 transition hover:border-slate-900 hover:text-slate-900"
        >
          <RotateCcw className="h-4 w-4" />
          Start over
        </button>
      </div>
    </section>
  );
}
