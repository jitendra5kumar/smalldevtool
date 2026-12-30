"use client";

import { useEffect, useRef, useState } from "react";
import type { ChangeEvent, DragEvent } from "react";
import { ArrowDown, ArrowUp, FileText, Upload, X } from "lucide-react";

type Props = {
  label: string;
  accept?: string;
  required?: boolean;
  multiple?: boolean;
  maxMb: number;
  /** Return false to reject the selection. The reason is shown by the form. */
  onFileSelect: (files: File[]) => Promise<boolean>;
};

function fileSize(bytes: number) {
  return bytes < 1_000_000 ? `${Math.max(1, Math.round(bytes / 1000))} KB` : `${(bytes / 1_000_000).toFixed(1)} MB`;
}

export default function FileUploader({ label, accept, required, multiple, maxMb, onFileSelect }: Props) {
  const inputRef = useRef<HTMLInputElement | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [busy, setBusy] = useState(false);
  const [files, setFiles] = useState<File[]>([]);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);

  const formats = Array.from(
    new Set((accept || "").split(",").map((item) => item.trim()).filter((item) => item.startsWith(".")).map((item) => item.slice(1).toUpperCase()))
  ).filter((format) => format !== "JPEG");

  const onlyFile = files.length === 1 ? files[0] : null;

  useEffect(() => {
    if (!onlyFile?.type.startsWith("image/")) {
      setPreviewUrl(null);
      return;
    }
    const objectUrl = URL.createObjectURL(onlyFile);
    setPreviewUrl(objectUrl);
    return () => URL.revokeObjectURL(objectUrl);
  }, [onlyFile]);

  async function select(next: File[]) {
    setBusy(true);
    try {
      if (await onFileSelect(next)) setFiles(next);
    } finally {
      setBusy(false);
      // Lets the visitor choose the same file again after removing it.
      if (inputRef.current) inputRef.current.value = "";
    }
  }

  function add(list: FileList | null) {
    const chosen = Array.from(list || []);
    if (chosen.length) void select(multiple ? [...files, ...chosen] : chosen.slice(0, 1));
  }

  function move(index: number, by: number) {
    const next = [...files];
    [next[index], next[index + by]] = [next[index + by], next[index]];
    void select(next);
  }

  const iconButton = "inline-flex h-11 w-11 items-center justify-center rounded-lg text-slate-600 hover:bg-slate-100 hover:text-ink disabled:opacity-30";

  return (
    <div className="space-y-3">
      <p className="tool-label">
        {label}
        {required && <span className="font-normal text-slate-600"> (required)</span>}
      </p>

      <input
        ref={inputRef}
        type="file"
        accept={accept || "*/*"}
        multiple={multiple}
        aria-label={label}
        className="hidden"
        onChange={(event: ChangeEvent<HTMLInputElement>) => add(event.target.files)}
      />

      <button
        type="button"
        onClick={() => inputRef.current?.click()}
        onDragOver={(event: DragEvent) => {
          event.preventDefault();
          setIsDragging(true);
        }}
        onDragLeave={() => setIsDragging(false)}
        onDrop={(event: DragEvent) => {
          event.preventDefault();
          setIsDragging(false);
          add(event.dataTransfer.files);
        }}
        className={`block w-full rounded-xl border-2 border-dashed px-5 text-center transition-colors ${files.length ? "py-5" : "py-10"} ${
          isDragging ? "border-brand bg-brand-soft" : "border-slate-300 hover:border-brand hover:bg-brand-soft"
        }`}
      >
        {!files.length && <Upload className="mx-auto mb-3 h-8 w-8 text-primary" aria-hidden="true" />}
        <span className="block font-semibold text-ink">
          {busy ? "Reading…" : files.length ? (multiple ? "Add more files" : "Choose another file") : `Choose ${multiple ? "files" : "a file"} or drop ${multiple ? "them" : "it"} here`}
        </span>
        <span className="mt-1 block text-sm text-slate-600">
          {formats.length ? `${formats.join(", ")}, ` : ""}up to {maxMb} MB{multiple ? " each" : ""}
        </span>
      </button>

      {!!files.length && (
        <ul className="divide-y divide-slate-200 rounded-xl border border-slate-200" aria-label="Selected files">
          {files.map((file, index) => (
            <li key={`${file.name}-${file.size}-${index}`} className="flex items-center gap-3 py-1.5 pl-3 pr-1.5">
              {multiple ? (
                <span className="w-6 shrink-0 text-center text-sm font-semibold tabular-nums text-primary">{index + 1}</span>
              ) : (
                <FileText className="h-5 w-5 shrink-0 text-primary" aria-hidden="true" />
              )}
              <span className="min-w-0 flex-1">
                <span className="block truncate text-sm font-medium text-ink">{file.name}</span>
                <span className="block text-xs text-slate-600">{fileSize(file.size)}</span>
              </span>
              {multiple && files.length > 1 && (
                <>
                  <button type="button" className={iconButton} disabled={busy || index === 0} aria-label={`Move ${file.name} up`} onClick={() => move(index, -1)}>
                    <ArrowUp className="h-4 w-4" aria-hidden="true" />
                  </button>
                  <button type="button" className={iconButton} disabled={busy || index === files.length - 1} aria-label={`Move ${file.name} down`} onClick={() => move(index, 1)}>
                    <ArrowDown className="h-4 w-4" aria-hidden="true" />
                  </button>
                </>
              )}
              <button type="button" className={iconButton} disabled={busy} aria-label={`Remove ${file.name}`} onClick={() => void select(files.filter((_, position) => position !== index))}>
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </li>
          ))}
        </ul>
      )}

      {previewUrl && onlyFile && (
        <img src={previewUrl} alt={`Preview of ${onlyFile.name}`} className="max-h-44 rounded-lg border border-slate-200 object-contain" />
      )}
    </div>
  );
}
