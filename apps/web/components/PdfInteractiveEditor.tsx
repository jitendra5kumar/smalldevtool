"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import type { ChangeEvent, PointerEvent as ReactPointerEvent } from "react";
import {
  Bold, Download, Eraser, Highlighter, ImagePlus, Italic, MousePointer2, PenLine, Redo2, Trash2, Type, Undo2, ZoomIn, ZoomOut
} from "lucide-react";
import type { PDFDocumentProxy, PDFPageProxy } from "pdfjs-dist";
import { base64ToUint8Array, loadImage, makeCanvas, parseDataUrlMeta } from "@/lib/clientFileTools";
import { BASELINE, CSS_FONTS, LINE_HEIGHT, exportPdf, isSaved, measureText } from "@/lib/pdfEditor";
import type { Box, EditorItem, FontFamily, PageInfo, TextItem } from "@/lib/pdfEditor";

type Props = { pdfDataUrl: string; fileName?: string };
type Tool = "edit" | "text" | "draw" | "highlight" | "whiteout";
type Edits = { items: EditorItem[]; removed: number[] };
/** A run of text on the original page that can be clicked and replaced. */
type TextRun = Box & { text: string; size: number; baseline: number; font: FontFamily; bold: boolean; italic: boolean };
type LoadedPdf = { doc: PDFDocumentProxy; bytes: Uint8Array; pages: PageInfo[] };

const TOOLS: Array<{ id: Tool; label: string; hint: string; icon: typeof Type }> = [
  { id: "edit", label: "Edit", hint: "Click any text on the page to change it. Drag things you added to move them.", icon: MousePointer2 },
  { id: "text", label: "Add text", hint: "Click where the new text should start, then type.", icon: Type },
  { id: "draw", label: "Draw / sign", hint: "Draw or sign with your mouse, pen or finger.", icon: PenLine },
  { id: "highlight", label: "Highlight", hint: "Drag over the area to highlight.", icon: Highlighter },
  { id: "whiteout", label: "White out", hint: "Drag over the area to cover it with white.", icon: Eraser }
];

const newId = () => Math.random().toString(36).slice(2);
const EMPTY: Edits = { items: [], removed: [] };
const buttonClass =
  "inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border px-3 text-sm font-semibold transition disabled:cursor-not-allowed disabled:opacity-40";
const plainButton = `${buttonClass} border-slate-300 bg-white text-slate-700 hover:border-primary`;
const activeButton = `${buttonClass} border-primary bg-primary text-white`;

/** Collects the text of a page into clickable runs. Call after rendering, when the font names are known. */
async function readTextRuns(page: PDFPageProxy, multiply: (a: number[], b: number[]) => number[]): Promise<TextRun[]> {
  const content = await page.getTextContent();
  const viewport = page.getViewport({ scale: 1 });
  const runs: Array<TextRun & { fontName: string }> = [];

  for (const item of content.items) {
    if (!("str" in item) || !item.str) continue;
    const [a, b, c, d, x, baseline] = multiply(viewport.transform, item.transform);
    const size = Math.hypot(c, d);
    // Sideways and slanted lines cannot be replaced with straight text.
    if (a <= 0 || d >= 0 || Math.abs(b) > 0.01 * a || size < 2) continue;

    const last = runs[runs.length - 1];
    const gap = last ? x - (last.x + last.w) : 0;
    if (
      last && last.fontName === item.fontName && Math.abs(last.baseline - baseline) < size * 0.15 &&
      Math.abs(last.size - size) < 0.5 && gap > -size * 0.5 && gap < size * 0.8
    ) {
      if (gap > size * 0.15 && !last.text.endsWith(" ") && !item.str.startsWith(" ")) last.text += " ";
      last.text += item.str;
      last.w = x + item.width - last.x;
      continue;
    }
    if (!item.str.trim()) continue;

    let name = "";
    try {
      name = String(page.commonObjs.get(item.fontName)?.name || "");
    } catch {
      // The font was not needed for drawing. The defaults below are fine.
    }
    const family = content.styles[item.fontName]?.fontFamily || "";
    const isMono = /mono|courier|consol/i.test(name) || family === "monospace";
    const isSerif = /times|serif|georgia|garamond|cambria|roman|minion|palatino|book/i.test(name) && !/sans/i.test(name);
    runs.push({
      fontName: item.fontName,
      text: item.str,
      x,
      baseline,
      size,
      w: item.width,
      y: baseline - size * 0.85,
      h: size * 1.1,
      font: isMono ? "mono" : isSerif || family === "serif" ? "serif" : "sans",
      bold: /bold|black|heavy|semibold|demi/i.test(name),
      italic: /italic|oblique/i.test(name)
    });
  }
  return runs
    // Text painted over in an earlier edit is still in the file. Only the newer text on top can be clicked.
    .filter((run, i) => !runs.some((other, j) => j > i && Math.abs(other.baseline - run.baseline) < 1 && Math.abs(other.x - run.x) < 1))
    .map((run) => ({ ...run, text: run.text.trimEnd() }));
}

/** Reads the background colour and the text colour of an area from the rendered page. */
function sampleColors(canvas: HTMLCanvasElement, area: Box, pageWidth: number) {
  const ratio = canvas.width / pageWidth;
  const fallback = { background: "#ffffff", ink: "#000000" };
  const x = Math.max(0, Math.floor(area.x * ratio));
  const y = Math.max(0, Math.floor(area.y * ratio));
  const w = Math.min(canvas.width - x, Math.ceil(area.w * ratio));
  const h = Math.min(canvas.height - y, Math.ceil(area.h * ratio));
  const ctx = canvas.getContext("2d");
  if (!ctx || w < 1 || h < 1) return fallback;

  const { data } = ctx.getImageData(x, y, w, h);
  const counts = new Map<number, number>();
  for (let i = 0; i < data.length; i += 4) {
    const key = (data[i] << 16) | (data[i + 1] << 8) | data[i + 2];
    counts.set(key, (counts.get(key) || 0) + 1);
  }
  const hex = (value: number) => `#${value.toString(16).padStart(6, "0")}`;
  const background = [...counts].reduce((best, entry) => (entry[1] > best[1] ? entry : best))[0];
  const distance = (value: number) =>
    Math.abs((value >> 16) - (background >> 16)) +
    Math.abs(((value >> 8) & 255) - ((background >> 8) & 255)) +
    Math.abs((value & 255) - (background & 255));
  const ink = [...counts.keys()].reduce((best, value) => (distance(value) > distance(best) ? value : best), background);
  return { background: hex(background), ink: ink === background ? "#000000" : hex(ink) };
}

type PageViewProps = {
  pdf: LoadedPdf;
  index: number;
  scale: number;
  tool: Tool;
  color: string;
  items: EditorItem[];
  selectedId: string | null;
  canRemove: boolean;
  onSelect: (id: string | null) => void;
  onAdd: (item: EditorItem, select: boolean) => void;
  onChange: (item: EditorItem, step: string) => void;
  onDelete: (id: string) => void;
  onVisible: (index: number) => void;
  onRemovePage: (index: number) => void;
};

function PageView({
  pdf, index, scale, tool, color, items, selectedId, canRemove, onSelect, onAdd, onChange, onDelete, onVisible, onRemovePage
}: PageViewProps) {
  const { width, height } = pdf.pages[index];
  const rootRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [near, setNear] = useState(false);
  const [runs, setRuns] = useState<TextRun[] | null>(null);
  const [failed, setFailed] = useState(false);
  const [draft, setDraft] = useState<Array<[number, number]>>([]);
  const dragRef = useRef<{ item: EditorItem; startX: number; startY: number; resize: boolean; step: string } | null>(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    // Only pages close to the screen are drawn, which keeps long files light on phones.
    const nearby = new IntersectionObserver(([entry]) => setNear(entry.isIntersecting), { rootMargin: "800px 0px" });
    const current = new IntersectionObserver(([entry]) => entry.isIntersecting && onVisible(index), {
      rootMargin: "-45% 0px -45% 0px"
    });
    nearby.observe(root);
    current.observe(root);
    return () => {
      nearby.disconnect();
      current.disconnect();
    };
  }, [index, onVisible]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!near || !canvas) return;
    let cancelled = false;
    let cancelRender = () => {};

    void (async () => {
      try {
        const page = await pdf.doc.getPage(index + 1);
        if (cancelled) return;
        // Keep the bitmap below the size limit of mobile browsers.
        const ratio = Math.min(scale * Math.min(window.devicePixelRatio || 1, 2), Math.sqrt(12_000_000 / (width * height)));
        const viewport = page.getViewport({ scale: ratio });
        const target = document.createElement("canvas");
        target.width = Math.round(viewport.width);
        target.height = Math.round(viewport.height);
        const targetContext = target.getContext("2d");
        if (!targetContext) throw new Error("No canvas");
        const task = page.render({ canvasContext: targetContext, viewport });
        cancelRender = () => task.cancel();
        await task.promise;
        if (cancelled) return;
        canvas.width = target.width;
        canvas.height = target.height;
        canvas.getContext("2d")?.drawImage(target, 0, 0);
        const { Util } = await import("pdfjs-dist");
        const nextRuns = await readTextRuns(page, Util.transform);
        if (!cancelled) {
          setRuns(nextRuns);
          setFailed(false);
        }
      } catch {
        if (!cancelled) setFailed(true);
      }
    })();

    return () => {
      cancelled = true;
      cancelRender();
    };
  }, [near, pdf, index, scale, width, height]);

  useEffect(() => {
    if (!near && canvasRef.current) canvasRef.current.width = 0;
  }, [near]);

  function toPoint(event: ReactPointerEvent): [number, number] {
    const rect = rootRef.current!.getBoundingClientRect();
    return [
      Math.min(width, Math.max(0, (event.clientX - rect.left) / scale)),
      Math.min(height, Math.max(0, (event.clientY - rect.top) / scale))
    ];
  }

  function onPointerDown(event: ReactPointerEvent<HTMLDivElement>) {
    if (event.button !== 0) return;
    const [x, y] = toPoint(event);
    if (tool === "edit") {
      onSelect(null);
    } else if (tool === "text") {
      // Without this the click would take the focus away from the new text box.
      event.preventDefault();
      const size = 14;
      onAdd(
        { id: newId(), page: index, kind: "text", x, y: Math.max(0, y - size * 0.6), text: "", size, font: "sans", bold: false, italic: false, color, changed: true },
        true
      );
    } else {
      event.currentTarget.setPointerCapture(event.pointerId);
      setDraft([[x, y]]);
    }
  }

  function onPointerMove(event: ReactPointerEvent<HTMLDivElement>) {
    if (!draft.length) return;
    const point = toPoint(event);
    setDraft((current) => (tool === "draw" ? [...current, point] : [current[0], point]));
  }

  const draftBox = (): Box => {
    const [start, end = start] = draft;
    return { x: Math.min(start[0], end[0]), y: Math.min(start[1], end[1]), w: Math.abs(start[0] - end[0]), h: Math.abs(start[1] - end[1]) };
  };

  function onPointerUp() {
    if (!draft.length) return;
    if (tool === "draw") {
      onAdd({ id: newId(), page: index, kind: "ink", points: draft, color, width: 2 }, false);
    } else if (tool === "highlight" || tool === "whiteout") {
      const box = draftBox();
      if (box.w > 2 && box.h > 2) {
        onAdd({ id: newId(), page: index, kind: tool, ...box, color: tool === "highlight" ? "#fff176" : "#ffffff" }, false);
      }
    }
    setDraft([]);
  }

  function replaceRun(run: TextRun) {
    const cover = { x: run.x - 0.5, y: run.y, w: run.w + 1, h: run.h };
    const colors = canvasRef.current ? sampleColors(canvasRef.current, cover, width) : { background: "#ffffff", ink: "#000000" };
    onAdd(
      {
        id: newId(), page: index, kind: "text", x: run.x, y: run.baseline - BASELINE[run.font] * run.size,
        text: run.text, size: Math.round(run.size * 100) / 100, font: run.font, bold: run.bold, italic: run.italic,
        color: colors.ink, cover: { ...cover, color: colors.background }, changed: false
      },
      true
    );
  }

  function startDrag(event: ReactPointerEvent, item: EditorItem, resize = false) {
    if (tool !== "edit" && !(tool === "text" && item.kind === "text")) return;
    event.stopPropagation();
    event.preventDefault();
    onSelect(item.id);
    (event.currentTarget as HTMLElement).setPointerCapture(event.pointerId);
    dragRef.current = { item, startX: event.clientX, startY: event.clientY, resize, step: `drag-${newId()}` };
  }

  function moveDrag(event: ReactPointerEvent) {
    const drag = dragRef.current;
    if (!drag) return;
    const dx = (event.clientX - drag.startX) / scale;
    const dy = (event.clientY - drag.startY) / scale;
    if (!dx && !dy) return;
    const { item } = drag;
    if (item.kind === "ink") {
      onChange({ ...item, points: item.points.map(([x, y]) => [x + dx, y + dy] as [number, number]) }, drag.step);
    } else if (drag.resize && item.kind !== "text") {
      const w = Math.max(8, item.w + dx);
      onChange({ ...item, w, h: item.kind === "image" ? (w * item.h) / item.w : Math.max(4, item.h + dy) }, drag.step);
    } else {
      onChange({ ...item, x: item.x + dx, y: item.y + dy, ...(item.kind === "text" ? { changed: true } : {}) } as EditorItem, drag.step);
    }
  }

  const dragHandlers = (item: EditorItem, resize = false) => ({
    onPointerDown: (event: ReactPointerEvent) => startDrag(event, item, resize),
    onPointerMove: moveDrag,
    onPointerUp: () => (dragRef.current = null),
    onPointerCancel: () => (dragRef.current = null)
  });

  const replaced = items.filter((item): item is TextItem => item.kind === "text" && !!item.cover);
  const covers = (run: TextRun) => replaced.some((item) => Math.abs(item.cover!.x + 0.5 - run.x) < 0.1 && Math.abs(item.cover!.y - run.y) < 0.1);
  const canMove = tool === "edit";
  const drawing = tool === "draw" || tool === "highlight" || tool === "whiteout";

  return (
    <div className="mx-auto mb-5" style={{ width: width * scale }}>
      <div className="mb-1 flex items-center justify-between text-xs font-semibold text-slate-600">
        <span>Page {index + 1}</span>
        {canRemove && (
          <button type="button" className="inline-flex items-center gap-1 rounded px-2 py-1 hover:bg-red-50 hover:text-red-700" onClick={() => onRemovePage(index)} aria-label={`Delete page ${index + 1}`}>
            <Trash2 className="h-3.5 w-3.5" aria-hidden="true" /> Delete page
          </button>
        )}
      </div>
      <div
        ref={rootRef}
        data-page={index + 1}
        className={`relative overflow-hidden bg-white shadow ring-1 ring-slate-300 ${drawing ? "cursor-crosshair touch-none" : tool === "text" ? "cursor-text" : ""}`}
        style={{ width: width * scale, height: height * scale }}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerCancel={() => setDraft([])}
      >
        <canvas ref={canvasRef} className="pointer-events-none absolute inset-0 h-full w-full" aria-hidden="true" />
        {!runs && <p className="absolute inset-x-0 top-6 text-center text-sm text-slate-500">{failed ? "This page could not be displayed." : "Loading page..."}</p>}

        {tool === "edit" && runs?.map((run, i) => covers(run) ? null : (
          <button
            key={i}
            type="button"
            aria-label={`Edit text: ${run.text}`}
            className="absolute rounded-sm hover:bg-primary/10 hover:outline hover:outline-1 hover:outline-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary"
            style={{ left: run.x * scale, top: run.y * scale, width: run.w * scale, height: run.h * scale }}
            onPointerDown={(event) => event.stopPropagation()}
            onClick={() => replaceRun(run)}
          />
        ))}

        {replaced.map((item) => (
          <div
            key={`cover-${item.id}`}
            className="pointer-events-none absolute"
            style={{ left: item.cover!.x * scale, top: item.cover!.y * scale, width: item.cover!.w * scale, height: item.cover!.h * scale, background: item.cover!.color }}
          />
        ))}

        {items.map((item) => {
          const selected = item.id === selectedId;
          if (item.kind === "ink") {
            const points = (item.points.length > 1 ? item.points : [item.points[0], item.points[0]]).map((p) => p.join(",")).join(" ");
            return (
              <svg key={item.id} viewBox={`0 0 ${width} ${height}`} className="pointer-events-none absolute inset-0 h-full w-full">
                {selected && <polyline points={points} fill="none" stroke="#0F766E" strokeOpacity={0.3} strokeWidth={item.width + 6} strokeLinecap="round" strokeLinejoin="round" />}
                <polyline points={points} fill="none" stroke={item.color} strokeWidth={item.width} strokeLinecap="round" strokeLinejoin="round" />
                <polyline
                  points={points} fill="none" stroke="transparent" strokeWidth={item.width + 12} strokeLinecap="round"
                  style={{ pointerEvents: canMove ? "stroke" : "none", cursor: "move", touchAction: "none" }}
                  {...dragHandlers(item)}
                />
              </svg>
            );
          }
          if (item.kind === "text") {
            const size = measureText(item);
            return (
              <div key={item.id} className="absolute" style={{ left: item.x * scale, top: item.y * scale, pointerEvents: drawing ? "none" : undefined }}>
                <textarea
                  aria-label={`Text on page ${index + 1}`}
                  value={item.text}
                  autoFocus={selected}
                  spellCheck={false}
                  wrap="off"
                  rows={item.text.split("\n").length}
                  onPointerDown={(event) => event.stopPropagation()}
                  onFocus={() => onSelect(item.id)}
                  onChange={(event) => onChange({ ...item, text: event.target.value, changed: true }, `type-${item.id}`)}
                  className={`block resize-none overflow-hidden border-0 bg-transparent p-0 outline-none ${selected ? "ring-1 ring-primary" : "hover:ring-1 hover:ring-primary/50"}`}
                  style={{
                    width: Math.max(size.w + item.size * 0.6, item.size * 2) * scale,
                    height: size.h * scale,
                    fontSize: item.size * scale,
                    lineHeight: LINE_HEIGHT,
                    fontFamily: CSS_FONTS[item.font],
                    fontWeight: item.bold ? 700 : 400,
                    fontStyle: item.italic ? "italic" : "normal",
                    color: item.color
                  }}
                />
                {selected && (
                  <span
                    role="presentation"
                    title="Drag to move"
                    className="absolute -left-6 top-0 flex h-6 w-5 cursor-move touch-none select-none items-center justify-center rounded bg-primary text-xs text-white"
                    style={item.x * scale < 26 ? { left: 0, top: size.h * scale + 4 } : undefined}
                    {...dragHandlers(item)}
                  >
                    ⠿
                  </span>
                )}
              </div>
            );
          }
          return (
            <div
              key={item.id}
              data-kind={item.kind}
              tabIndex={canMove ? 0 : -1}
              role="group"
              aria-label={`${item.kind} on page ${index + 1}`}
              onFocus={() => canMove && onSelect(item.id)}
              onKeyDown={(event) => (event.key === "Delete" || event.key === "Backspace") && onDelete(item.id)}
              className={`absolute touch-none ${selected ? "ring-2 ring-primary" : ""}`}
              style={{
                left: item.x * scale, top: item.y * scale, width: item.w * scale, height: item.h * scale, cursor: "move",
                pointerEvents: canMove ? "auto" : "none",
                background: item.kind === "image" ? `center / 100% 100% url("${item.src}")` : item.color,
                mixBlendMode: item.kind === "highlight" ? "multiply" : undefined
              }}
              {...dragHandlers(item)}
            >
              {selected && (
                <span className="absolute bottom-0 right-0 h-4 w-4 cursor-nwse-resize touch-none rounded-tl bg-primary" title="Drag to resize" {...dragHandlers(item, true)} />
              )}
            </div>
          );
        })}

        {draft.length > 0 && tool === "draw" && (
          <svg viewBox={`0 0 ${width} ${height}`} className="pointer-events-none absolute inset-0 h-full w-full">
            <polyline points={draft.map((p) => p.join(",")).join(" ")} fill="none" stroke={color} strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        )}
        {draft.length > 1 && tool !== "draw" && (
          <div
            className="pointer-events-none absolute border border-primary"
            style={{
              left: draftBox().x * scale, top: draftBox().y * scale, width: draftBox().w * scale, height: draftBox().h * scale,
              background: tool === "highlight" ? "rgba(255,241,118,.6)" : "rgba(255,255,255,.85)"
            }}
          />
        )}
      </div>
    </div>
  );
}

export default function PdfInteractiveEditor({ pdfDataUrl, fileName }: Props) {
  const viewRef = useRef<HTMLDivElement | null>(null);
  const imageInputRef = useRef<HTMLInputElement | null>(null);
  const visiblePage = useRef(0);
  const lastStep = useRef("");
  const [pdf, setPdf] = useState<LoadedPdf | null>(null);
  const [error, setError] = useState("");
  const [status, setStatus] = useState("");
  const [saving, setSaving] = useState(false);
  const [tool, setTool] = useState<Tool>("edit");
  const [color, setColor] = useState("#111827");
  const [zoom, setZoom] = useState(1);
  const [viewWidth, setViewWidth] = useState(0);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [history, setHistory] = useState<{ past: Edits[]; now: Edits; future: Edits[] }>({ past: [], now: EMPTY, future: [] });
  const { items, removed } = history.now;
  const selected = items.find((item) => item.id === selectedId);

  useEffect(() => {
    let cancelled = false;
    let opened: PDFDocumentProxy | null = null;
    setPdf(null);
    setError("");
    setStatus("");
    setSelectedId(null);
    setHistory({ past: [], now: EMPTY, future: [] });

    void (async () => {
      try {
        const meta = parseDataUrlMeta(pdfDataUrl);
        if (!meta) throw new Error("Please upload a valid PDF file.");
        const bytes = base64ToUint8Array(meta.base64);
        const [pdfjs, { PDFDocument }] = await Promise.all([import("pdfjs-dist"), import("pdf-lib")]);
        // Fails early for files that could be shown but not saved.
        await PDFDocument.load(bytes);
        pdfjs.GlobalWorkerOptions.workerSrc = new URL("pdfjs-dist/build/pdf.worker.min.js", import.meta.url).toString();
        // pdf.js takes over the buffer it is given, so it gets a copy. Eval stays off: a PDF must never run code (CVE-2024-4367).
        const doc = await pdfjs.getDocument({ data: bytes.slice(), isEvalSupported: false }).promise;
        opened = doc;
        const pages: PageInfo[] = [];
        for (let i = 1; i <= doc.numPages; i += 1) {
          const viewport = (await doc.getPage(i)).getViewport({ scale: 1 });
          const { width, height } = viewport;
          const [ox, oy] = viewport.convertToPdfPoint(0, height);
          const [rx, ry] = viewport.convertToPdfPoint(1, height);
          const [ux, uy] = viewport.convertToPdfPoint(0, height - 1);
          pages.push({ width, height, matrix: [rx - ox, ry - oy, ux - ox, uy - oy, ox, oy] });
        }
        if (cancelled) void doc.destroy();
        else setPdf({ doc, bytes, pages });
      } catch (err) {
        if (cancelled) return;
        const message = err instanceof Error ? `${err.name} ${err.message}` : "";
        setError(
          /password|encrypt/i.test(message)
            ? "This PDF is password-protected or locked against changes. Remove the protection in the program that created it, then upload it again."
            : "This PDF could not be opened. The file may be damaged or not a real PDF."
        );
      }
    })();

    return () => {
      cancelled = true;
      void opened?.destroy();
    };
  }, [pdfDataUrl]);

  useEffect(() => {
    const view = viewRef.current;
    if (!view) return;
    const observer = new ResizeObserver(() => setViewWidth(view.clientWidth));
    observer.observe(view);
    return () => observer.disconnect();
  }, [pdf]);

  const unsaved = !status && (removed.length > 0 || items.some(isSaved));
  useEffect(() => {
    if (!unsaved) return;
    const warn = (event: BeforeUnloadEvent) => event.preventDefault();
    window.addEventListener("beforeunload", warn);
    return () => window.removeEventListener("beforeunload", warn);
  }, [unsaved]);

  /** Records a change. Calls with the same `step`, such as typing in one box, become one undo step. */
  const edit = useCallback((change: (now: Edits) => Edits, step = "") => {
    const merge = step !== "" && step === lastStep.current;
    lastStep.current = step;
    setStatus("");
    setHistory((h) => ({ past: merge ? h.past : [...h.past.slice(-99), h.now], now: change(h.now), future: [] }));
  }, []);

  const select = useCallback((id: string | null) => {
    setSelectedId(id);
    // Drop original text that was clicked but not changed, and new text boxes left empty.
    setHistory((h) => {
      const kept = h.now.items.filter((item) => item.id === id || isSaved(item));
      if (kept.length === h.now.items.length) return h;
      // Such a click should not leave an undo step behind either.
      const before = h.past[h.past.length - 1];
      const isNoStep = before && before.removed === h.now.removed && before.items.length === kept.length && kept.every((item, i) => item === before.items[i]);
      return isNoStep ? { ...h, past: h.past.slice(0, -1), now: before } : { ...h, now: { ...h.now, items: kept } };
    });
  }, []);

  const addItem = useCallback((item: EditorItem, focus: boolean) => {
    if (focus) {
      select(null);
      setSelectedId(item.id);
    }
    edit((now) => ({ ...now, items: [...now.items, item] }), item.kind === "text" ? `type-${item.id}` : "");
    if (focus && item.kind !== "text") setTool("edit");
  }, [edit, select]);

  const changeItem = useCallback(
    (item: EditorItem, step: string) => edit((now) => ({ ...now, items: now.items.map((other) => (other.id === item.id ? item : other)) }), step),
    [edit]
  );
  const deleteItem = useCallback((id: string) => {
    setSelectedId(null);
    edit((now) => ({ ...now, items: now.items.filter((item) => item.id !== id) }));
  }, [edit]);
  const removePage = useCallback((index: number) => {
    setSelectedId(null);
    edit((now) => ({ ...now, removed: [...now.removed, index] }));
  }, [edit]);
  const onVisible = useCallback((index: number) => {
    visiblePage.current = index;
  }, []);

  function step(direction: "undo" | "redo") {
    lastStep.current = "";
    setSelectedId(null);
    setStatus("");
    setHistory((h) => {
      if (direction === "undo") {
        const previous = h.past[h.past.length - 1];
        return previous ? { past: h.past.slice(0, -1), now: previous, future: [h.now, ...h.future] } : h;
      }
      const [next, ...rest] = h.future;
      return next ? { past: [...h.past, h.now], now: next, future: rest } : h;
    });
  }

  function styleText(change: Partial<TextItem>) {
    if (selected?.kind === "text") changeItem({ ...selected, ...change, changed: true }, `style-${selected.id}-${Object.keys(change)[0]}`);
  }

  async function addImage(event: ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];
    event.target.value = "";
    if (!file || !pdf) return;
    const url = URL.createObjectURL(file);
    try {
      // Redrawing turns any format into PNG, applies the photo's rotation and limits the size.
      const image = await loadImage(url);
      const shrink = Math.min(1, 1600 / Math.max(image.naturalWidth, image.naturalHeight));
      const { canvas, ctx } = makeCanvas(image.naturalWidth * shrink, image.naturalHeight * shrink);
      ctx.drawImage(image, 0, 0, canvas.width, canvas.height);
      const firstKept = pdf.pages.findIndex((_, i) => !removed.includes(i));
      const page = removed.includes(visiblePage.current) ? firstKept : visiblePage.current;
      const { width, height } = pdf.pages[page];
      const fit = Math.min((width * 0.35) / canvas.width, (height * 0.35) / canvas.height);
      const w = canvas.width * fit;
      const h = canvas.height * fit;
      addItem({ id: newId(), page, kind: "image", src: canvas.toDataURL("image/png"), x: (width - w) / 2, y: (height - h) / 2, w, h }, true);
      setError("");
    } catch {
      setError("This image could not be opened. Try a JPG or PNG file.");
    } finally {
      URL.revokeObjectURL(url);
    }
  }

  async function download() {
    if (!pdf) return;
    setSaving(true);
    setError("");
    try {
      const output = await exportPdf(pdf.bytes, pdf.pages, items, removed);
      const url = URL.createObjectURL(new Blob([new Uint8Array(output)], { type: "application/pdf" }));
      const link = document.createElement("a");
      link.href = url;
      link.download = `${(fileName || "document").replace(/\.pdf$/i, "") || "document"}-edited.pdf`;
      document.body.appendChild(link);
      link.click();
      link.remove();
      setTimeout(() => URL.revokeObjectURL(url), 10_000);
      setStatus("Your edited PDF has been downloaded. You can keep editing and download again.");
    } catch {
      setError("The edited PDF could not be saved. Undo your last change and try again.");
    } finally {
      setSaving(false);
    }
  }

  const fitWidth = Math.max(100, Math.min(viewWidth - 24, 900));

  if (!pdf) {
    return error
      ? <p role="alert" className="rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-700">{error}</p>
      : <p role="status" className="rounded-lg border border-slate-200 p-4 text-sm text-slate-500">Opening your PDF...</p>;
  }

  return (
    <div className="rounded-xl border border-slate-200 bg-white">
      <div className="top-0 z-20 space-y-2 rounded-t-xl border-b border-slate-200 bg-white p-3 sm:sticky">
        <div className="flex flex-wrap gap-2" role="toolbar" aria-label="PDF editing tools">
          {TOOLS.map(({ id, label, icon: Icon }) => (
            <button key={id} type="button" aria-pressed={tool === id} aria-label={label} title={label} className={tool === id ? activeButton : plainButton} onClick={() => { select(null); setTool(id); }}>
              <Icon className="h-4 w-4" aria-hidden="true" /> <span className="hidden sm:inline">{label}</span>
            </button>
          ))}
          <button type="button" aria-label="Add image" title="Add image" className={plainButton} onClick={() => imageInputRef.current?.click()}>
            <ImagePlus className="h-4 w-4" aria-hidden="true" /> <span className="hidden sm:inline">Image</span>
          </button>
          <input ref={imageInputRef} type="file" accept="image/*" className="hidden" aria-label="Choose an image to add" onChange={(event) => void addImage(event)} />
          <button type="button" aria-label="Undo" title="Undo" className={plainButton} disabled={!history.past.length} onClick={() => step("undo")}><Undo2 className="h-4 w-4" aria-hidden="true" /></button>
          <button type="button" aria-label="Redo" title="Redo" className={plainButton} disabled={!history.future.length} onClick={() => step("redo")}><Redo2 className="h-4 w-4" aria-hidden="true" /></button>
          <button type="button" aria-label="Zoom out" title="Zoom out" className={plainButton} disabled={zoom <= 0.5} onClick={() => setZoom((z) => z - 0.25)}><ZoomOut className="h-4 w-4" aria-hidden="true" /></button>
          <button type="button" aria-label="Zoom in" title="Zoom in" className={plainButton} disabled={zoom >= 3} onClick={() => setZoom((z) => z + 0.25)}><ZoomIn className="h-4 w-4" aria-hidden="true" /></button>
          <button type="button" className={`${activeButton} sm:ml-auto`} disabled={saving} onClick={() => void download()}>
            <Download className="h-4 w-4" aria-hidden="true" /> {saving ? "Saving..." : "Download PDF"}
          </button>
        </div>

        <div className="flex min-h-[40px] flex-wrap items-center gap-2 text-sm text-slate-600">
          {selected?.kind === "text" ? (
            <>
              <select aria-label="Font" className="h-10 rounded-lg border border-slate-300 bg-white px-2" value={selected.font} onChange={(event) => styleText({ font: event.target.value as FontFamily })}>
                <option value="sans">Helvetica</option>
                <option value="serif">Times</option>
                <option value="mono">Courier</option>
              </select>
              <input
                aria-label="Font size" type="number" min={4} max={200} step="any" className="h-10 w-20 rounded-lg border border-slate-300 px-2" value={selected.size}
                onChange={(event) => { const size = Number(event.target.value); if (size >= 1 && size <= 200) styleText({ size }); }}
              />
              <button type="button" aria-label="Bold" aria-pressed={selected.bold} className={selected.bold ? activeButton : plainButton} onClick={() => styleText({ bold: !selected.bold })}><Bold className="h-4 w-4" aria-hidden="true" /></button>
              <button type="button" aria-label="Italic" aria-pressed={selected.italic} className={selected.italic ? activeButton : plainButton} onClick={() => styleText({ italic: !selected.italic })}><Italic className="h-4 w-4" aria-hidden="true" /></button>
            </>
          ) : (
            <span>{TOOLS.find(({ id }) => id === tool)?.hint}</span>
          )}
          {(selected?.kind === "text" || tool === "text" || tool === "draw") && (
            <input
              aria-label="Colour" type="color" className="h-10 w-12 cursor-pointer rounded-lg border border-slate-300 bg-white p-1" value={selected?.kind === "text" ? selected.color : color}
              onChange={(event) => (selected?.kind === "text" ? styleText({ color: event.target.value }) : setColor(event.target.value))}
            />
          )}
          {selected && (
            <button
              type="button" className={plainButton}
              // Deleting replaced text removes it from the page. Undo brings the original back.
              onClick={() => {
                if (selected.kind === "text" && selected.cover && selected.text) {
                  changeItem({ ...selected, text: "", changed: true }, "");
                  setSelectedId(null);
                } else deleteItem(selected.id);
              }}
            >
              <Trash2 className="h-4 w-4" aria-hidden="true" /> Delete
            </button>
          )}
        </div>
        {error && <p role="alert" className="rounded-lg border border-red-200 bg-red-50 p-2 text-sm text-red-700">{error}</p>}
        {status && <p role="status" className="rounded-lg border border-emerald-200 bg-emerald-50 p-2 text-sm text-emerald-800">{status}</p>}
      </div>

      <div ref={viewRef} className="max-h-[80vh] min-h-[320px] overflow-auto bg-slate-100 p-3">
        {viewWidth > 0 && pdf.pages.map((page, index) => removed.includes(index) ? null : (
          <PageView
            key={index} pdf={pdf} index={index} scale={(fitWidth / page.width) * zoom} tool={tool} color={color}
            items={items.filter((item) => item.page === index)} selectedId={selectedId}
            canRemove={pdf.pages.length - removed.length > 1}
            onSelect={select} onAdd={addItem} onChange={changeItem} onDelete={deleteItem} onVisible={onVisible} onRemovePage={removePage}
          />
        ))}
      </div>
      <p className="border-t border-slate-200 p-3 text-xs leading-5 text-slate-500">
        Replaced and whited-out content is covered, not erased: someone could still copy it out of the file. Do not use this to hide confidential details.
      </p>
    </div>
  );
}
