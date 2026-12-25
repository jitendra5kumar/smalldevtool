"use client";

import { useEffect, useRef, useState } from "react";
import { generateToolResult } from "@/lib/api";

type Props = {
  pdfDataUrl: string;
  fileName?: string;
};

export default function PdfInteractiveEditor({ pdfDataUrl, fileName }: Props) {
  const editorRef = useRef<HTMLDivElement | null>(null);
  const renderedDocRef = useRef<HTMLDivElement | null>(null);
  const editedPdfObjectUrlRef = useRef<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [docxDataUrl, setDocxDataUrl] = useState("");
  const [editedPdfDataUrl, setEditedPdfDataUrl] = useState("");

  function isDataUrl(value: string, mimePrefix: string) {
    return new RegExp(`^data:${mimePrefix};base64,`, "i").test(value);
  }

  function getBaseName() {
    const source = String(fileName || "document").trim();
    return source.replace(/\.(pdf|docx|doc)$/i, "") || "document";
  }

  function normalizeRenderedLayout(root: HTMLElement) {
    const nodes = Array.from(root.querySelectorAll<HTMLElement>("p, div, span, li, a, strong, b"));
    for (const node of nodes) {
      const computed = window.getComputedStyle(node);
      const fontSize = Number.parseFloat(computed.fontSize || "0") || 12;
      const lineHeight = Number.parseFloat(computed.lineHeight || "0");
      const isAbsolute = computed.position === "absolute";
      const hasTinyLineHeight = Number.isFinite(lineHeight) && lineHeight > 0 && lineHeight < fontSize * 1.1;

      if (isAbsolute) {
        node.style.position = "static";
        node.style.left = "auto";
        node.style.top = "auto";
        node.style.right = "auto";
        node.style.bottom = "auto";
      }

      if (hasTinyLineHeight) {
        node.style.lineHeight = "1.35";
      }

      if (computed.overflow === "hidden") {
        node.style.overflow = "visible";
      }

      if (computed.whiteSpace === "nowrap") {
        node.style.whiteSpace = "normal";
      }

      if (computed.height !== "auto") {
        node.style.height = "auto";
        node.style.minHeight = "0";
      }
    }
  }

  async function downloadDataUrl(dataUrl: string, downloadName: string) {
    const blob = await fetch(dataUrl).then((result) => result.blob());
    const objectUrl = URL.createObjectURL(blob);
    const anchor = document.createElement("a");
    anchor.href = objectUrl;
    anchor.download = downloadName;
    document.body.appendChild(anchor);
    anchor.click();
    anchor.remove();
    setTimeout(() => URL.revokeObjectURL(objectUrl), 2000);
  }

  async function loadEditor() {
    setLoading(true);
    setError("");
    setEditedPdfDataUrl("");

    try {
      let nextDocxData = pdfDataUrl;
      if (String(fileName || "").toLowerCase().endsWith(".pdf")) {
        const response = await generateToolResult("pdf-to-word-converter", { pdfData: pdfDataUrl });
        nextDocxData = typeof response.result === "string" ? response.result : "";
      }

      if (!isDataUrl(nextDocxData, "application/vnd.openxmlformats-officedocument.wordprocessingml.document")) {
        throw new Error(nextDocxData || "PDF to Word conversion failed.");
      }

      setDocxDataUrl(nextDocxData);
      const arrayBuffer = await fetch(nextDocxData).then((result) => result.arrayBuffer());
      const { renderAsync } = await import("docx-preview");

      if (editorRef.current) {
        const host = editorRef.current;
        const shadowRoot = host.shadowRoot ?? host.attachShadow({ mode: "open" });
        shadowRoot.innerHTML = "";

        const isolationStyle = document.createElement("style");
        isolationStyle.textContent = [
          ":host { all: initial; display: block; }",
          ".docx-host, .docx-host * { box-sizing: border-box; }",
          ".docx-host { background: #f1f5f9; padding: 12px; min-height: 540px; overflow: auto; }",
          ".docx-editor { line-height: 1.4 !important; color: #111827 !important; }",
          ".docx-editor p, .docx-editor li, .docx-editor span, .docx-editor div {",
          "  overflow: visible !important;",
          "  height: auto !important;",
          "}",
          ".docx-editor a { color: #1d4ed8 !important; text-decoration: underline !important; }",
          ".docx-editor [contenteditable=\"true\"]:focus { outline: none; }"
        ].join("\n");
        shadowRoot.appendChild(isolationStyle);

        const docxHost = document.createElement("div");
        docxHost.className = "docx-host";
        shadowRoot.appendChild(docxHost);
        renderedDocRef.current = docxHost;

        await renderAsync(arrayBuffer, docxHost, docxHost, {
          className: "docx-editor",
          inWrapper: true,
          breakPages: true,
          useBase64URL: true,
          renderHeaders: true,
          renderFooters: true
        });

        normalizeRenderedLayout(docxHost);
        const editableRoot =
          docxHost.querySelector<HTMLElement>(".docx-editor-wrapper") ||
          docxHost.querySelector<HTMLElement>(".docx-editor") ||
          docxHost;
        editableRoot.contentEditable = "true";
        editableRoot.setAttribute("spellcheck", "false");
        editableRoot.style.caretColor = "#0f172a";
      }
    } catch (err) {
      const message = err instanceof Error ? err.message : "Unable to load editable document.";
      setError(message);
      setDocxDataUrl("");
      renderedDocRef.current = null;
      if (editorRef.current?.shadowRoot) {
        editorRef.current.shadowRoot.innerHTML = "";
      }
    } finally {
      setLoading(false);
    }
  }

  async function downloadEditedPdf() {
    if (!renderedDocRef.current) return;

    const pageNodes = Array.from(renderedDocRef.current.querySelectorAll<HTMLElement>(".docx-page"));
    const exportNodes = pageNodes.length ? pageNodes : [renderedDocRef.current];
    if (!exportNodes.length) {
      setError("Please add or edit text before downloading PDF.");
      return;
    }

    setSaving(true);
    setError("");

    try {
      const [{ default: html2canvas }, { jsPDF }] = await Promise.all([
        import("html2canvas"),
        import("jspdf")
      ]);

      const pdf = new jsPDF({
        orientation: "portrait",
        unit: "pt",
        format: "a4",
        compress: true
      });

      const pageWidth = pdf.internal.pageSize.getWidth();
      const pageHeight = pdf.internal.pageSize.getHeight();

      for (let i = 0; i < exportNodes.length; i += 1) {
        const node = exportNodes[i];
        const canvas = await html2canvas(node, {
          scale: 2,
          backgroundColor: "#ffffff",
          useCORS: true,
          allowTaint: true,
          logging: false
        });

        const imageData = canvas.toDataURL("image/jpeg", 0.96);
        const ratio = Math.min(pageWidth / canvas.width, pageHeight / canvas.height);
        const renderWidth = canvas.width * ratio;
        const renderHeight = canvas.height * ratio;
        const offsetX = (pageWidth - renderWidth) / 2;
        const offsetY = (pageHeight - renderHeight) / 2;

        if (i > 0) {
          pdf.addPage();
        }

        pdf.addImage(imageData, "JPEG", offsetX, offsetY, renderWidth, renderHeight, undefined, "FAST");
      }

      const pdfBlob = pdf.output("blob");
      const objectUrl = URL.createObjectURL(pdfBlob);

      if (editedPdfObjectUrlRef.current) {
        URL.revokeObjectURL(editedPdfObjectUrlRef.current);
      }
      editedPdfObjectUrlRef.current = objectUrl;
      setEditedPdfDataUrl(objectUrl);

      const anchor = document.createElement("a");
      anchor.href = objectUrl;
      anchor.download = `${getBaseName()}-edited.pdf`;
      document.body.appendChild(anchor);
      anchor.click();
      anchor.remove();
    } catch (err) {
      const message = err instanceof Error ? err.message : "Unable to export edited PDF.";
      setError(message);
    } finally {
      setSaving(false);
    }
  }

  useEffect(() => {
    void loadEditor();
  }, [pdfDataUrl, fileName]);

  useEffect(() => {
    return () => {
      if (editedPdfObjectUrlRef.current) {
        URL.revokeObjectURL(editedPdfObjectUrlRef.current);
        editedPdfObjectUrlRef.current = null;
      }
    };
  }, []);

  if (loading) {
    return (
      <div className="border p-4 text-sm text-slate-500">
        Loading document...
      </div>
    );
  }

  return (
    <div className="border rounded-lg p-4 bg-white">
      <p className="font-semibold mb-3">{fileName || "document"}</p>

      <div className="mb-3 flex flex-wrap gap-2">
        <button
          type="button"
          onClick={() => void downloadDataUrl(docxDataUrl, `${getBaseName()}.docx`)}
          disabled={!docxDataUrl || saving}
          className="rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-slate-700 disabled:cursor-not-allowed disabled:opacity-60"
        >
          Download Word
        </button>
        <button
          type="button"
          onClick={() => void downloadEditedPdf()}
          disabled={saving}
          className="rounded-lg bg-slate-900 px-4 py-2 text-sm font-semibold text-white disabled:cursor-not-allowed disabled:opacity-60"
        >
          {saving ? "Converting to PDF..." : "Download Edited PDF"}
        </button>
      </div>

      <p className="mb-3 text-xs text-slate-500">
        Click on the text below and type to edit it, then choose Download Edited PDF. "Download Word" gives you the converted original without your edits.
      </p>

      <div
        ref={editorRef}
        className="border min-h-[500px] overflow-auto bg-white"
      />

      {error ? (
        <p className="mt-3 rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-700">
          {error}
        </p>
      ) : null}

      {editedPdfDataUrl ? (
        <div className="mt-4">
          <p className="mb-2 text-sm font-semibold text-slate-700">Edited PDF Preview</p>
          <iframe
            src={editedPdfDataUrl}
            title="Edited PDF Preview"
            className="h-[420px] w-full rounded-lg border border-slate-200"
          />
        </div>
      ) : null}
    </div>
  );
}
