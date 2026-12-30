"use client";

import { useEffect, useState } from "react";
import { Download, RotateCcw, Share2 } from "lucide-react";
import CopyButton from "./CopyButton";

type Props = {
  slug: string;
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

const textFormats: Record<string, { extension: string; mime: string }> = {
  "json-formatter": { extension: "json", mime: "application/json" },
  "json-to-csv-converter": { extension: "csv", mime: "text/csv" },
  "markdown-to-html-converter": { extension: "html", mime: "text/html" },
  "html-minifier": { extension: "html", mime: "text/html" },
  "meta-tag-generator": { extension: "html", mime: "text/html" },
  "css-minifier": { extension: "css", mime: "text/css" },
  "javascript-minifier": { extension: "js", mime: "text/javascript" },
  "xml-sitemap-generator": { extension: "xml", mime: "application/xml" },
  "html-formatter": { extension: "html", mime: "text/html" },
  "text-diff-checker": { extension: "diff", mime: "text/plain" }
};

/** Results in which the line structure matters, so long lines scroll instead of wrapping. */
const codeResults = new Set(["json-formatter", "json-validator", "json-to-csv-converter", "html-formatter", "xml-sitemap-generator"]);

function formatFileSize(bytes: number) {
  if (bytes < 1_000_000) return `${(bytes / 1000).toFixed(bytes < 100_000 ? 1 : 0)} KB`;
  return `${(bytes / 1_000_000).toFixed(2)} MB`;
}

/** Size of the decoded file inside a base64 data URL. */
function dataUrlBytes(dataUrl: string) {
  const length = dataUrl.length - dataUrl.indexOf(",") - 1;
  const padding = dataUrl.endsWith("==") ? 2 : dataUrl.endsWith("=") ? 1 : 0;
  return Math.floor((length * 3) / 4) - padding;
}

export default function ResultPanel({ slug, value, onStartOver }: Props) {
  const [dimensions, setDimensions] = useState("");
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
  const title = slug === "qr-code-generator" ? "Your QR code" : isDataUrl ? "Your file is ready" : "Result";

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
      downloadBlob(blob, `${slug}.${extension}`);
      return;
    }

    if (isAudioResult) {
      const anchor = document.createElement("a");
      anchor.href = value;
      anchor.download = "text-to-speech.mp3";
      anchor.click();
      return;
    }

    if (isDataUrl) {
      const extensionMap: Record<string, string> = {
        "application/pdf": "pdf",
        "application/zip": "zip",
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
      downloadBlob(blob, `${slug}.${extension}`);
      return;
    }

    const format = textFormats[slug] || { extension: "txt", mime: "text/plain" };
    // Excel needs the byte order mark to read accented letters in a CSV file.
    const text = format.extension === "csv" ? `\uFEFF${value}` : value;
    const fileName = slug === "xml-sitemap-generator" ? "sitemap" : slug;
    downloadBlob(new Blob([text], { type: `${format.mime};charset=utf-8` }), `${fileName}.${format.extension}`);
  }

  async function shareResult() {
    try {
      const blob = isDataUrl ? dataUrlToBlob(value) : null;
      const file = blob ? new File([blob], `${slug}.${blob.type.split("/")[1]?.replace("jpeg", "jpg") || "bin"}`, { type: blob.type }) : null;

      if (file && navigator.canShare?.({ files: [file] })) {
        await navigator.share({ files: [file] });
        setShareStatus("Shared");
      } else if (!file && navigator.share) {
        await navigator.share({ text: value.slice(0, 8000) });
        setShareStatus("Shared");
      } else {
        await navigator.clipboard.writeText(isDataUrl ? window.location.href : value.slice(0, 8000));
        setShareStatus(isDataUrl ? "Page link copied" : "Copied");
      }
    } catch {
      setShareStatus("Unable to share");
    }

    setTimeout(() => setShareStatus(""), 1500);
  }

  return (
    <section className="rounded-xl border border-slate-300 bg-white p-4 sm:p-5">
      <div className="mb-4 flex flex-wrap items-start justify-between gap-3">
        <div>
          <h2 className="text-lg font-semibold text-ink">{title}</h2>
          {isDataUrl ? (
            <p className="mt-1 text-sm text-slate-600">
              File size: <strong>{formatFileSize(dataUrlBytes(value))}</strong>
              {isImageDataUrl && dimensions ? `, ${dimensions} px` : ""}
            </p>
          ) : null}
        </div>
        {!isDataUrl && !isAudioResult ? <CopyButton text={value} label="Copy" /> : null}
      </div>

      <div className="mb-4 rounded-xl border border-slate-200 bg-slate-50 p-3">
        {isImageDataUrl ? (
          <img
            src={value}
            alt="Preview of your result"
            onLoad={(event) => setDimensions(`${event.currentTarget.naturalWidth} x ${event.currentTarget.naturalHeight}`)}
            className="mx-auto h-auto max-h-[420px] w-full rounded-lg border border-slate-200 bg-white object-contain"
          />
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
            {dataUrlMime === "application/zip" ? "A ZIP file with one image per page. Download it to see the pages." : "Download the file to open it."}
          </p>
        ) : (
          <pre
            tabIndex={0}
            aria-label="Result"
            className={`max-h-[480px] overflow-auto rounded-lg bg-white p-3 text-sm leading-6 text-ink ${codeResults.has(slug) ? "" : "whitespace-pre-wrap break-words"}`}
          >
            {slug === "text-diff-checker"
              ? value.split("\n").map((line, index) => (
                  <span
                    key={index}
                    className={`block min-h-6 whitespace-pre-wrap break-words px-2 ${
                      line.startsWith("+ ") ? "bg-green-100" : line.startsWith("- ") ? "bg-red-100" : ""
                    }`}
                  >
                    {line}
                  </span>
                ))
              : value}
          </pre>
        )}
      </div>

      <div className="flex flex-wrap items-center gap-2">
        <button
          type="button"
          onClick={downloadResult}
          className="btn-primary"
        >
          <Download className="h-4 w-4" />
          Download
        </button>
        <button
          type="button"
          onClick={() => void shareResult()}
          className="btn-secondary"
        >
          <Share2 className="h-4 w-4" />
          {shareStatus || "Share"}
        </button>
        <button
          type="button"
          onClick={onStartOver}
          className="btn-secondary"
        >
          <RotateCcw className="h-4 w-4" />
          Start over
        </button>
      </div>
    </section>
  );
}
