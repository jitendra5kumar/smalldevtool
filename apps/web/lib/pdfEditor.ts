import type { PDFFont, PDFImage } from "pdf-lib";

/**
 * Data model and export of the PDF editor.
 * Positions are in PDF points on the page as the visitor sees it: origin top left, y down.
 */

export type FontFamily = "sans" | "serif" | "mono";
export type Box = { x: number; y: number; w: number; h: number };

type Base = { id: string; page: number };
export type TextItem = Base & {
  kind: "text";
  x: number;
  y: number;
  text: string;
  size: number;
  font: FontFamily;
  bold: boolean;
  italic: boolean;
  color: string;
  /** Set when this text replaces text of the original page, which is painted over. */
  cover?: Box & { color: string };
  /** False while original text was only clicked, not changed. Such items are not saved. */
  changed: boolean;
};
export type RectItem = Base & Box & { kind: "highlight" | "whiteout"; color: string };
export type ImageItem = Base & Box & { kind: "image"; src: string };
export type InkItem = Base & { kind: "ink"; points: Array<[number, number]>; color: string; width: number };
export type EditorItem = TextItem | RectItem | ImageItem | InkItem;

export type PageInfo = {
  width: number;
  height: number;
  /** Maps page points (origin bottom left, as displayed) to the PDF's own coordinates. Handles rotated pages. */
  matrix: [number, number, number, number, number, number];
};

export const LINE_HEIGHT = 1.2;
export const CSS_FONTS: Record<FontFamily, string> = {
  sans: "Helvetica, Arial, sans-serif",
  serif: "'Times New Roman', Times, serif",
  mono: "'Courier New', Courier, monospace"
};
/** Distance from the top of a line to its baseline, as a share of the font size. */
export const BASELINE: Record<FontFamily, number> = { sans: 0.947, serif: 0.938, mono: 0.867 };

export const cssFont = (item: Pick<TextItem, "font" | "bold" | "italic">, size: number) =>
  `${item.italic ? "italic " : ""}${item.bold ? "bold " : ""}${size}px ${CSS_FONTS[item.font]}`;

let measureContext: CanvasRenderingContext2D | null = null;
export function measureText(item: TextItem) {
  measureContext ||= document.createElement("canvas").getContext("2d");
  const lines = item.text.split("\n");
  if (!measureContext) return { w: item.text.length * item.size * 0.6, h: lines.length * item.size * LINE_HEIGHT };
  // Measure large and scale down: browsers round small font sizes.
  measureContext.font = cssFont(item, 100);
  const widest = Math.max(...lines.map((line) => measureContext!.measureText(line).width));
  return { w: (widest * item.size) / 100, h: lines.length * item.size * LINE_HEIGHT };
}

/** Draws a line as a picture, for scripts the standard PDF fonts do not contain, such as Hindi. */
export function lineToPng(item: TextItem, line: string) {
  const scale = Math.min(4, 2000 / Math.max(1, measureText({ ...item, text: line }).w));
  const canvas = document.createElement("canvas");
  const pad = item.size * 0.3;
  const w = measureText({ ...item, text: line }).w + pad * 2;
  const h = item.size * 2;
  canvas.width = Math.ceil(w * scale);
  canvas.height = Math.ceil(h * scale);
  const ctx = canvas.getContext("2d");
  if (!ctx) throw new Error("Your browser could not draw the text.");
  ctx.scale(scale, scale);
  ctx.font = cssFont(item, item.size);
  ctx.fillStyle = item.color;
  ctx.fillText(line, pad, item.size * 1.3);
  return { src: canvas.toDataURL("image/png"), w, h, dx: pad, baseline: item.size * 1.3 };
}

export function isSaved(item: EditorItem) {
  if (item.kind !== "text") return true;
  return item.cover ? item.changed : item.text.trim() !== "";
}

export async function exportPdf(source: Uint8Array, pages: PageInfo[], items: EditorItem[], removedPages: number[]) {
  const { PDFDocument, StandardFonts, BlendMode, LineCapStyle, rgb, pushGraphicsState, popGraphicsState, concatTransformationMatrix } =
    await import("pdf-lib");
  const doc = await PDFDocument.load(source);

  const fontNames = {
    sans: [StandardFonts.Helvetica, StandardFonts.HelveticaBold, StandardFonts.HelveticaOblique, StandardFonts.HelveticaBoldOblique],
    serif: [StandardFonts.TimesRoman, StandardFonts.TimesRomanBold, StandardFonts.TimesRomanItalic, StandardFonts.TimesRomanBoldItalic],
    mono: [StandardFonts.Courier, StandardFonts.CourierBold, StandardFonts.CourierOblique, StandardFonts.CourierBoldOblique]
  };
  const fonts = new Map<string, PDFFont>();
  const images = new Map<string, PDFImage>();
  const getFont = async (item: TextItem) => {
    const name = fontNames[item.font][(item.bold ? 1 : 0) + (item.italic ? 2 : 0)];
    if (!fonts.has(name)) fonts.set(name, await doc.embedFont(name));
    return fonts.get(name)!;
  };
  const getImage = async (src: string) => {
    if (!images.has(src)) images.set(src, src.startsWith("data:image/png") ? await doc.embedPng(src) : await doc.embedJpg(src));
    return images.get(src)!;
  };
  const toColor = (hex: string) => {
    const value = Number.parseInt(hex.slice(1), 16);
    return rgb(((value >> 16) & 255) / 255, ((value >> 8) & 255) / 255, (value & 255) / 255);
  };

  for (let index = 0; index < pages.length; index += 1) {
    const pageItems = items.filter((item) => item.page === index && isSaved(item));
    if (!pageItems.length || removedPages.includes(index)) continue;

    const page = doc.getPage(index);
    const { height, matrix } = pages[index];
    page.pushOperators(pushGraphicsState(), concatTransformationMatrix(...matrix));

    // Painted-over areas first, so that they never hide another replacement next to them.
    for (const item of pageItems) {
      if (item.kind !== "text" || !item.cover) continue;
      const { x, y, w, h, color } = item.cover;
      page.drawRectangle({ x, y: height - y - h, width: w, height: h, color: toColor(color) });
    }

    for (const item of pageItems) {
      if (item.kind === "ink") {
        const [first, ...rest] = item.points;
        const path = `M ${first[0]} ${first[1]} ${(rest.length ? rest : [first]).map(([x, y]) => `L ${x} ${y}`).join(" ")}`;
        page.drawSvgPath(path, {
          x: 0,
          y: height,
          borderColor: toColor(item.color),
          borderWidth: item.width,
          borderLineCap: LineCapStyle.Round
        });
      } else if (item.kind === "image") {
        page.drawImage(await getImage(item.src), { x: item.x, y: height - item.y - item.h, width: item.w, height: item.h });
      } else if (item.kind !== "text") {
        page.drawRectangle({
          x: item.x,
          y: height - item.y - item.h,
          width: item.w,
          height: item.h,
          color: toColor(item.color),
          blendMode: item.kind === "highlight" ? BlendMode.Multiply : undefined
        });
      } else {
        const font = await getFont(item);
        const lines = item.text.replace(/\t/g, "    ").split("\n");
        for (let row = 0; row < lines.length; row += 1) {
          const line = lines[row];
          if (!line.trim()) continue;
          const baseline = item.y + (row * LINE_HEIGHT + BASELINE[item.font]) * item.size;
          let encodable = true;
          try {
            font.encodeText(line);
          } catch {
            encodable = false;
          }
          if (encodable) {
            page.drawText(line, { x: item.x, y: height - baseline, size: item.size, font, color: toColor(item.color) });
          } else {
            const png = lineToPng(item, line);
            page.drawImage(await getImage(png.src), {
              x: item.x - png.dx,
              y: height - (baseline - png.baseline) - png.h,
              width: png.w,
              height: png.h
            });
          }
        }
      }
    }
    page.pushOperators(popGraphicsState());
  }

  [...removedPages].sort((a, b) => b - a).forEach((index) => doc.removePage(index));
  return doc.save();
}
