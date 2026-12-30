import type { PDFFont, PDFImage, PDFPage } from "pdf-lib";
import { lineToPng, measureText, type TextItem } from "./pdfEditor";
import { invoiceTotals, money, toNumber, type Invoice } from "./invoice";
import type { Resume } from "./resume";

/** Writes the PDF of the invoice and resume tools. Loaded on demand. */

const INK = "#0b1b33";
const GREY = "#475569";
const MARGIN = 50;

type Style = { size?: number; bold?: boolean; color?: string };

async function createWriter(title: string, pageSize: [number, number]) {
  const { PDFDocument, StandardFonts, rgb } = await import("pdf-lib");
  const doc = await PDFDocument.create();
  doc.setTitle(title);
  doc.setCreator("SmallDevTool");
  const regular = await doc.embedFont(StandardFonts.Helvetica);
  const strong = await doc.embedFont(StandardFonts.HelveticaBold);
  const [width, height] = pageSize;
  let page: PDFPage = doc.addPage(pageSize);

  const toColor = (hex: string) => {
    const value = Number.parseInt(hex.slice(1), 16);
    return rgb(((value >> 16) & 255) / 255, ((value >> 8) & 255) / 255, (value & 255) / 255);
  };
  const encodable = (font: PDFFont, text: string) => {
    try {
      font.encodeText(text);
      return true;
    } catch {
      return false;
    }
  };
  const item = (text: string, { size = 10, bold = false, color = INK }: Style): TextItem => ({
    id: "", page: 0, kind: "text", x: 0, y: 0, text, size, font: "sans", bold, italic: false, color, changed: true
  });
  const clean = (text: string) => text.replace(/\t/g, "    ").replace(/[\u00a0\u202f]/g, " ").replace(/[\u200b\ufeff\r]/g, "");
  const textWidth = (text: string, style: Style = {}) => {
    const font = style.bold ? strong : regular;
    return encodable(font, text) ? font.widthOfTextAtSize(text, style.size || 10) : measureText(item(text, style)).w;
  };

  const writer = {
    doc,
    width,
    /** Distance of the next line from the top of the page. */
    y: MARGIN,
    right: width - MARGIN,
    textWidth,
    /** Starts a new page when less than `space` points are left. */
    need(space: number) {
      if (writer.y + space <= height - MARGIN) return false;
      page = doc.addPage(pageSize);
      writer.y = MARGIN;
      return true;
    },
    wrap(source: string, max: number, style: Style = {}) {
      const lines: string[] = [];
      for (const paragraph of clean(source).split("\n")) {
        let line = "";
        for (const word of paragraph.split(" ")) {
          const next = line ? `${line} ${word}` : word;
          if (textWidth(next, style) <= max) {
            line = next;
            continue;
          }
          if (line) lines.push(line);
          line = "";
          // A word wider than the column, such as a long link, is cut.
          for (const letter of word) {
            if (line && textWidth(line + letter, style) > max) {
              lines.push(line);
              line = "";
            }
            line += letter;
          }
        }
        lines.push(line);
      }
      return lines;
    },
    /** Writes one line with its baseline at `y` from the top. */
    async line(text: string, x: number, y: number, style: Style & { align?: "right" } = {}) {
      const value = clean(text);
      if (!value.trim()) return;
      const font = style.bold ? strong : regular;
      const size = style.size || 10;
      const left = style.align === "right" ? x - textWidth(value, style) : x;
      if (encodable(font, value)) {
        page.drawText(value, { x: left, y: height - y, size, font, color: toColor(style.color || INK) });
        return;
      }
      const png = lineToPng(item(value, style), value);
      page.drawImage(await doc.embedPng(png.src), { x: left - png.dx, y: height - y - (png.h - png.baseline), width: png.w, height: png.h });
    },
    /** Writes wrapped text at the current position and moves down. */
    async paragraph(source: string, x: number, max: number, style: Style & { leading?: number } = {}) {
      const leading = style.leading || (style.size || 10) * 1.4;
      for (const line of writer.wrap(source, max, style)) {
        writer.need(leading);
        writer.y += leading;
        await writer.line(line, x, writer.y, style);
      }
    },
    rule(y: number, color = "#cbd5e1", thickness = 0.75) {
      page.drawLine({ start: { x: MARGIN, y: height - y }, end: { x: width - MARGIN, y: height - y }, thickness, color: toColor(color) });
    },
    image(image: PDFImage, x: number, y: number, w: number, h: number) {
      page.drawImage(image, { x, y: height - y - h, width: w, height: h });
    },
    async save() {
      const pages = doc.getPages();
      if (pages.length > 1) {
        for (let index = 0; index < pages.length; index += 1) {
          page = pages[index];
          await writer.line(`Page ${index + 1} of ${pages.length}`, width - MARGIN, height - 24, { size: 8, color: GREY, align: "right" });
        }
      }
      return doc.save();
    }
  };
  return writer;
}

const A4: [number, number] = [595.28, 841.89];
const LETTER: [number, number] = [612, 792];

export function formatDate(value: string) {
  return /^\d{4}-\d{2}-\d{2}$/.test(value)
    ? new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" }).format(new Date(`${value}T00:00:00Z`))
    : value;
}

export async function invoicePdf(source: Invoice) {
  const invoice = { ...source, items: source.items.filter((item) => item.description.trim() || item.price.trim()) };
  const w = await createWriter(`${invoice.title} ${invoice.number}`.trim(), A4);
  const totals = invoiceTotals(invoice);
  const amount = (value: number) => money(value, invoice.currency, "code");

  if (invoice.logo) {
    const image = await (invoice.logo.startsWith("data:image/png") ? w.doc.embedPng(invoice.logo) : w.doc.embedJpg(invoice.logo));
    const scale = Math.min(150 / image.width, 60 / image.height, 1);
    w.image(image, MARGIN, MARGIN - 10, image.width * scale, image.height * scale);
    w.y = MARGIN - 10 + image.height * scale + 14;
  }

  const titleSize = 24;
  for (const line of w.wrap(invoice.title || "Invoice", 240, { size: titleSize, bold: true }).slice(0, 1)) {
    await w.line(line, w.right, MARGIN + 12, { size: titleSize, bold: true, align: "right" });
  }
  let metaY = MARGIN + 34;
  for (const [label, value] of [["No.", invoice.number], ["Date", formatDate(invoice.issued)], ["Due", formatDate(invoice.due)]]) {
    if (!value.trim()) continue;
    await w.line(`${label}: ${value}`, w.right, metaY, { color: GREY, align: "right" });
    metaY += 15;
  }

  const [name, ...address] = invoice.from.trim().split("\n");
  await w.paragraph(name, MARGIN, 270, { size: 13, bold: true });
  if (address.length) await w.paragraph(address.join("\n"), MARGIN, 270, { color: GREY });
  w.y = Math.max(w.y, metaY) + 18;

  await w.paragraph("Bill to", MARGIN, 270, { color: GREY });
  const [customer, ...customerAddress] = invoice.to.trim().split("\n");
  await w.paragraph(customer, MARGIN, 330, { size: 12, bold: true });
  if (customerAddress.length) await w.paragraph(customerAddress.join("\n"), MARGIN, 330, { color: GREY });
  w.y += 22;

  const quantityX = 360;
  const priceX = 455;
  const heading = async () => {
    w.y += 12;
    await w.line("Description", MARGIN, w.y, { bold: true });
    await w.line("Qty", quantityX, w.y, { bold: true, align: "right" });
    await w.line("Price", priceX, w.y, { bold: true, align: "right" });
    await w.line("Amount", w.right, w.y, { bold: true, align: "right" });
    w.y += 8;
    w.rule(w.y, INK, 1.2);
  };
  await heading();

  for (let index = 0; index < invoice.items.length; index += 1) {
    const item = invoice.items[index];
    const lines = w.wrap(item.description.trim(), 255);
    if (w.need(Math.min(lines.length, 6) * 14 + 14)) await heading();
    w.y += 16;
    await w.line(String(toNumber(item.quantity)), quantityX, w.y, { align: "right" });
    await w.line(amount(toNumber(item.price)).replace(/^[^\d-]+/, ""), priceX, w.y, { align: "right" });
    await w.line(amount(totals.lines[index]).replace(/^[^\d-]+/, ""), w.right, w.y, { align: "right" });
    for (let row = 0; row < lines.length; row += 1) {
      if (row) {
        if (w.need(14)) await heading();
        w.y += 14;
      }
      await w.line(lines[row], MARGIN, w.y);
    }
    w.y += 8;
    w.rule(w.y);
  }

  w.need(90);
  w.y += 8;
  const rows: Array<[string, string]> = [["Subtotal", amount(totals.subtotal)]];
  if (totals.discount) rows.push([`Discount (${toNumber(invoice.discount)}%)`, `-${amount(totals.discount)}`]);
  if (toNumber(invoice.tax)) rows.push([`${invoice.taxName.trim() || "Tax"} (${toNumber(invoice.tax)}%)`, amount(totals.tax)]);
  if (rows.length === 1) rows.pop();
  for (const [label, value] of rows) {
    w.y += 16;
    await w.line(label, priceX, w.y, { color: GREY, align: "right" });
    await w.line(value, w.right, w.y, { align: "right" });
  }
  w.y += 24;
  const total = amount(totals.total);
  await w.line(total, w.right, w.y, { size: 14, bold: true, align: "right" });
  await w.line("Total", Math.min(priceX, w.right - w.textWidth(total, { size: 14, bold: true }) - 16), w.y, { size: 14, bold: true, align: "right" });

  if (invoice.notes.trim()) {
    w.y += 26;
    w.need(40);
    await w.paragraph("Notes", MARGIN, w.width - MARGIN * 2, { bold: true });
    await w.paragraph(invoice.notes.trim(), MARGIN, w.width - MARGIN * 2, { color: GREY });
  }
  return w.save();
}

export async function resumePdf(resume: Resume) {
  const w = await createWriter(`${resume.name} resume`, resume.paper === "Letter" ? LETTER : A4);
  const full = w.width - MARGIN * 2;

  await w.paragraph(resume.name.trim(), MARGIN, full, { size: 22, bold: true, leading: 26 });
  if (resume.headline.trim()) await w.paragraph(resume.headline.trim(), MARGIN, full, { size: 12, color: GREY });
  const contact = [resume.email, resume.phone, resume.location, resume.links].map((part) => part.trim()).filter(Boolean).join("  |  ");
  if (contact) await w.paragraph(contact, MARGIN, full, { size: 9.5, color: GREY });

  const section = async (title: string) => {
    w.y += 14;
    // Keeps a heading together with the first lines below it.
    w.need(64);
    await w.paragraph(title, MARGIN, full, { size: 12.5, bold: true });
    w.y += 5;
    w.rule(w.y, "#ff7502", 1);
    w.y += 2;
  };
  const details = async (source: string) => {
    for (const row of source.split("\n").map((line) => line.trim().replace(/^[-*•]\s*/, "")).filter(Boolean)) {
      w.need(14);
      await w.line("•", MARGIN + 4, w.y + 14);
      await w.paragraph(row, MARGIN + 16, full - 16);
    }
  };

  if (resume.summary.trim()) {
    await section("Summary");
    await w.paragraph(resume.summary.trim(), MARGIN, full);
  }
  for (const [title, entries] of [["Experience", resume.experience], ["Education", resume.education]] as const) {
    const filled = entries.filter((entry) => entry.title.trim() || entry.place.trim());
    if (!filled.length) continue;
    await section(title);
    for (const entry of filled) {
      w.need(44);
      w.y += 4;
      const dates = entry.dates.trim();
      const dateWidth = dates ? w.textWidth(dates) + 14 : 0;
      if (dates) await w.line(dates, w.right, w.y + 15.4, { color: GREY, align: "right" });
      await w.paragraph(entry.title.trim() || entry.place.trim(), MARGIN, full - Math.min(dateWidth, full / 2), { size: 11, bold: true });
      if (entry.title.trim() && entry.place.trim()) await w.paragraph(entry.place.trim(), MARGIN, full, { color: GREY });
      await details(entry.details);
    }
  }
  if (resume.skills.trim()) {
    await section("Skills");
    await w.paragraph(resume.skills.trim(), MARGIN, full);
  }
  if (resume.extra.trim()) {
    await section(resume.extraTitle.trim() || "More");
    await details(resume.extra);
  }
  return w.save();
}
