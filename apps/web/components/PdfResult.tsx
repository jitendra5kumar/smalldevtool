"use client";

import { Download } from "lucide-react";
import { useEffect, useState } from "react";

/** Shows the first page of a finished PDF and offers the download. */
export default function PdfResult({ bytes, fileName }: { bytes: Uint8Array; fileName: string }) {
  const [url, setUrl] = useState("");
  const [preview, setPreview] = useState("");

  useEffect(() => {
    const objectUrl = URL.createObjectURL(new Blob([bytes as BlobPart], { type: "application/pdf" }));
    setUrl(objectUrl);
    let current = true;
    (async () => {
      const [{ pdfToImages }, { uint8ArrayToBase64 }] = await Promise.all([import("@/lib/pdfTools"), import("@/lib/clientFileTools")]);
      const image = await pdfToImages({ pdfData: `data:application/pdf;base64,${uint8ArrayToBase64(bytes)}`, pages: "1", dpi: "110" }, "image/png");
      if (current) setPreview(image);
    })().catch(() => {
      // The download works without a preview.
    });
    return () => {
      current = false;
      URL.revokeObjectURL(objectUrl);
    };
  }, [bytes]);

  return (
    <div className="space-y-4 rounded-xl bg-slate-50 p-4" role="status">
      <a href={url} download={fileName} className="btn-primary">
        <Download className="h-4 w-4" aria-hidden="true" />
        Download PDF
      </a>
      {preview && <img src={preview} alt="First page of your PDF" className="w-full max-w-xl border border-slate-300 bg-white" />}
    </div>
  );
}
