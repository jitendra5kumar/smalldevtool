"use client";

import { useEffect, useRef, useState } from "react";
import type { ChangeEvent, DragEvent, KeyboardEvent } from "react";
import { FileText, UploadCloud, Video, X } from "lucide-react";

type Props = {
  label: string;
  accept?: string;
  required?: boolean;
  multiple?: boolean;
  valueName?: string;
  onFileSelect: (file: File | File[] | null) => Promise<void> | void;
};

export default function FileUploader({ label, accept, required, multiple, valueName, onFileSelect }: Props) {
  const inputRef = useRef<HTMLInputElement | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [progress, setProgress] = useState(0);
  const [selectedFiles, setSelectedFiles] = useState<File[]>([]);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);

  const formats = Array.from(
    new Set((accept || "").split(",").map((item) => item.trim()).filter((item) => item.startsWith(".")).map((item) => item.slice(1).toUpperCase()))
  ).filter((format) => format !== "JPEG");

  const selectedFile = selectedFiles[0] || null;
  const previewFile = selectedFile && selectedFile.type.startsWith("image/");
  const previewVideo = selectedFile && selectedFile.type.startsWith("video/");

  useEffect(() => {
    if (!selectedFile) {
      setPreviewUrl(null);
      return;
    }

    if (!previewFile && !previewVideo) {
      setPreviewUrl(null);
      return;
    }

    const objectUrl = URL.createObjectURL(selectedFile);
    setPreviewUrl(objectUrl);
    return () => URL.revokeObjectURL(objectUrl);
  }, [selectedFile, previewFile, previewVideo]);

  async function processSelection(selection: File | File[] | null) {
    const files = Array.isArray(selection) ? selection : selection ? [selection] : [];
    if (!files.length) {
      setSelectedFiles([]);
      setProgress(0);
      await onFileSelect(null);
      return;
    }

    setSelectedFiles(files);
    setUploading(true);
    setProgress(8);

    const timer = window.setInterval(() => {
      setProgress((value) => (value >= 92 ? value : value + 8));
    }, 90);

    try {
      await onFileSelect(multiple ? files : files[0]);
      setProgress(100);
    } finally {
      window.clearInterval(timer);
      window.setTimeout(() => {
        setUploading(false);
      }, 200);
    }
  }

  function onInputChange(event: ChangeEvent<HTMLInputElement>) {
    const files = Array.from(event.target.files || []);
    void processSelection(multiple ? files : files[0] || null);
  }

  function onDrop(event: DragEvent<HTMLDivElement>) {
    event.preventDefault();
    setIsDragging(false);
    const files = Array.from(event.dataTransfer.files || []);
    void processSelection(multiple ? files : files[0] || null);
  }

  async function removeSelectedFile() {
    if (inputRef.current) inputRef.current.value = "";
    await processSelection(null);
  }

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <p className="text-sm font-semibold text-slate-800">
          {label}
          {required ? <span className="ml-1 text-primary">*</span> : null}
        </p>
        {valueName ? <p className="text-xs text-slate-500">Selected: {valueName}</p> : null}
      </div>

      <input ref={inputRef} type="file" accept={accept || "*/*"} multiple={multiple} className="hidden" onChange={onInputChange} />

      <div
        role="button"
        aria-label={`${label}: choose ${multiple ? "files" : "a file"}`}
        tabIndex={0}
        onKeyDown={(event: KeyboardEvent<HTMLDivElement>) => {
          if (event.key === "Enter" || event.key === " ") {
            event.preventDefault();
            inputRef.current?.click();
          }
        }}
        onClick={() => inputRef.current?.click()}
        onDragOver={(event) => {
          event.preventDefault();
          setIsDragging(true);
        }}
        onDragLeave={() => setIsDragging(false)}
        onDrop={onDrop}
        className={`relative rounded-2xl border-2 border-dashed px-5 py-10 text-center transition ${
          isDragging
            ? "border-primary bg-white shadow-lg"
            : "border-slate-300/90 bg-gradient-to-b from-white to-slate-50 hover:border-primary/70 hover:from-white hover:to-teal-50/40"
        }`}
      >
        <div
          className={`mx-auto inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-white to-teal-50 text-primary shadow-sm transition ${
            isDragging ? "scale-105 shadow-md" : ""
          }`}
        >
          <UploadCloud className="h-6 w-6" />
        </div>
        <p className="mt-4 text-base font-semibold text-slate-900">Drag & drop {multiple ? "files" : "your file"} here</p>
        <p className="mt-1 text-sm text-slate-600">or click to choose</p>
        {formats.length ? <p className="mt-2 text-xs text-slate-500">Accepted: {formats.join(", ")}</p> : null}
      </div>

      {uploading || progress > 0 ? (
        <div className="h-2 overflow-hidden rounded-full bg-slate-200">
          <div
            className="h-full rounded-full bg-gradient-to-r from-primary via-teal-500 to-blue-900 transition-all duration-200 ease-out"
            style={{ width: `${progress}%` }}
          />
        </div>
      ) : null}

      {selectedFile ? (
        <div className="rounded-xl border border-slate-200 bg-white p-3 shadow-sm">
          <div className="mb-3 flex items-center justify-between gap-3">
            <div className="min-w-0">
              <p className="truncate text-sm font-semibold text-slate-800">
                {multiple && selectedFiles.length > 1 ? `${selectedFiles.length} files selected` : selectedFile.name}
              </p>
              <p className="text-xs text-slate-500">
                {(selectedFiles.reduce((total, file) => total + file.size, 0) / (1024 * 1024)).toFixed(2)} MB
              </p>
            </div>
            <button
              type="button"
              onClick={() => void removeSelectedFile()}
              aria-label="Remove file"
              className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-slate-200 text-slate-500 transition hover:bg-red-50 hover:text-red-600"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          {previewUrl && previewFile ? (
            <img src={previewUrl} alt={selectedFile.name} className="max-h-44 w-full rounded-lg border border-slate-200 object-contain" />
          ) : null}
          {previewUrl && previewVideo ? (
            <video src={previewUrl} controls className="max-h-44 w-full rounded-lg border border-slate-200" />
          ) : null}
          {!previewUrl ? (
            <div className="flex items-center gap-2 rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-xs text-slate-600">
              {selectedFile.type.startsWith("video/") ? <Video className="h-4 w-4" /> : <FileText className="h-4 w-4" />}
              Preview unavailable for this file type.
            </div>
          ) : null}
        </div>
      ) : null}
    </div>
  );
}
