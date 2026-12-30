"use client";

import { Plus, X } from "lucide-react";
import { useState } from "react";
import type { ReactNode } from "react";
import { currencies, invoiceProblem, invoiceTotals, money, toNumber, type Invoice, type InvoiceItem } from "@/lib/invoice";
import { useDraft } from "@/lib/useDraft";
import PdfResult from "./PdfResult";

const localDate = (days = 0) => {
  const date = new Date();
  date.setDate(date.getDate() + days);
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}`;
};
const emptyItem: InvoiceItem = { description: "", quantity: "1", price: "" };
const start = (): Invoice => ({
  title: "Invoice", number: "INV-001", issued: localDate(), due: localDate(30), currency: "USD", from: "", to: "",
  items: [emptyItem], discount: "", taxName: "Tax", tax: "", notes: "", logo: ""
});

/** Reads a logo and makes it small. PNG keeps transparency and is accepted by the PDF writer. */
async function readLogo(file: File) {
  const url = URL.createObjectURL(file);
  try {
    const image = new Image();
    image.src = url;
    await image.decode();
    const scale = Math.min(1, 600 / Math.max(image.naturalWidth, image.naturalHeight));
    const canvas = document.createElement("canvas");
    canvas.width = Math.max(1, Math.round(image.naturalWidth * scale));
    canvas.height = Math.max(1, Math.round(image.naturalHeight * scale));
    canvas.getContext("2d")!.drawImage(image, 0, 0, canvas.width, canvas.height);
    return canvas.toDataURL("image/png");
  } finally {
    URL.revokeObjectURL(url);
  }
}

function Field({ label, children }: { label: string; children: ReactNode }) {
  return (
    <label className="tool-label">
      {label}
      {children}
    </label>
  );
}

export default function InvoiceBuilder() {
  const [invoice, setInvoice, clear] = useDraft<Invoice>("sdt:invoice", start);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const [pdf, setPdf] = useState<Uint8Array | null>(null);

  const change = (patch: Partial<Invoice>) => {
    setPdf(null);
    setError("");
    setInvoice((previous) => ({ ...previous, ...patch }));
  };
  const changeItem = (index: number, patch: Partial<InvoiceItem>) =>
    change({ items: invoice.items.map((item, position) => (position === index ? { ...item, ...patch } : item)) });
  const input = (key: "title" | "number" | "issued" | "due" | "discount" | "taxName" | "tax", type = "text") => (
    <input type={type} step="any" min={type === "number" ? 0 : undefined} className="tool-input" value={invoice[key]} onChange={(event) => change({ [key]: event.target.value })} />
  );
  const totals = invoiceTotals(invoice);
  const show = (value: number) => money(value, invoice.currency);

  async function create() {
    const problem = invoiceProblem(invoice);
    setError(problem);
    if (problem) return;
    setBusy(true);
    try {
      const { invoicePdf } = await import("@/lib/documentPdf");
      setPdf(await invoicePdf(invoice));
    } catch {
      setError("The PDF could not be created. Remove the logo and try again.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="space-y-6">
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <Field label="Heading">{input("title")}</Field>
        <Field label="Invoice number">{input("number")}</Field>
        <Field label="Invoice date">{input("issued", "date")}</Field>
        <Field label="Due date">{input("due", "date")}</Field>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="From">
          <textarea className="tool-textarea" rows={4} placeholder={"Your name or business\nAddress\nEmail, tax number"} value={invoice.from} onChange={(event) => change({ from: event.target.value })} />
        </Field>
        <Field label="Bill to">
          <textarea className="tool-textarea" rows={4} placeholder={"Customer name\nAddress"} value={invoice.to} onChange={(event) => change({ to: event.target.value })} />
        </Field>
      </div>

      <fieldset className="space-y-3">
        <legend className="mb-2 text-base font-semibold text-ink">Items</legend>
        {invoice.items.map((item, index) => (
          <div key={index} className="grid grid-cols-[1fr_1fr_auto] items-end gap-3 border-b border-slate-200 pb-4 sm:grid-cols-[minmax(0,1fr)_6rem_8rem_auto]">
            <div className="col-span-3 sm:col-span-1">
              <Field label="Description">
                <input className="tool-input" value={item.description} onChange={(event) => changeItem(index, { description: event.target.value })} />
              </Field>
            </div>
            <Field label="Quantity">
              <input type="number" step="any" className="tool-input" value={item.quantity} onChange={(event) => changeItem(index, { quantity: event.target.value })} />
            </Field>
            <Field label="Price">
              <input type="number" step="any" className="tool-input" value={item.price} onChange={(event) => changeItem(index, { price: event.target.value })} />
            </Field>
            <button
              type="button"
              aria-label={`Remove item ${index + 1}`}
              disabled={invoice.items.length === 1}
              onClick={() => change({ items: invoice.items.filter((_, position) => position !== index) })}
              className="inline-flex h-11 w-11 items-center justify-center rounded-lg text-slate-600 hover:bg-slate-100 disabled:opacity-30"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        ))}
        <button type="button" className="btn-secondary" onClick={() => change({ items: [...invoice.items, emptyItem] })}>
          <Plus className="h-4 w-4" aria-hidden="true" />
          Add item
        </button>
      </fieldset>

      <div className="grid gap-6 lg:grid-cols-2">
        <div className="grid content-start gap-4 sm:grid-cols-2">
          <Field label="Currency">
            <select className="tool-select" value={invoice.currency} onChange={(event) => change({ currency: event.target.value })}>
              {currencies.map((currency) => (
                <option key={currency}>{currency}</option>
              ))}
            </select>
          </Field>
          <Field label="Discount in %">{input("discount", "number")}</Field>
          <Field label="Tax name, such as GST or VAT">{input("taxName")}</Field>
          <Field label="Tax in %">{input("tax", "number")}</Field>
        </div>
        <dl className="grid grid-cols-[1fr_auto] content-start gap-x-6 gap-y-2 rounded-xl bg-slate-50 p-4 text-sm tabular-nums text-ink" aria-live="polite">
          <dt>Subtotal</dt>
          <dd className="text-right">{show(totals.subtotal)}</dd>
          <dt>Discount</dt>
          <dd className="text-right">{totals.discount ? `-${show(totals.discount)}` : show(0)}</dd>
          <dt>
            {invoice.taxName.trim() || "Tax"} ({toNumber(invoice.tax)}%)
          </dt>
          <dd className="text-right">{show(totals.tax)}</dd>
          <dt className="border-t border-slate-300 pt-2 text-lg font-bold">Total</dt>
          <dd className="border-t border-slate-300 pt-2 text-right text-lg font-bold">{show(totals.total)}</dd>
        </dl>
      </div>

      <Field label="Notes, such as bank details or payment terms">
        <textarea className="tool-textarea !min-h-24" rows={3} value={invoice.notes} onChange={(event) => change({ notes: event.target.value })} />
      </Field>

      <div className="flex flex-wrap items-center gap-3">
        {invoice.logo ? (
          <>
            <img src={invoice.logo} alt="Your logo" className="h-12 max-w-32 object-contain" />
            <button type="button" className="btn-secondary" onClick={() => change({ logo: "" })}>
              Remove logo
            </button>
          </>
        ) : (
          <label className="tool-label">
            Logo (optional)
            <input
              type="file"
              accept="image/png,image/jpeg,image/webp"
              className="mt-2 block w-full text-sm font-normal file:mr-3 file:min-h-11 file:rounded-lg file:border file:border-solid file:border-slate-300 file:bg-white file:px-4 file:font-semibold file:text-ink"
              onChange={async (event) => {
                const file = event.target.files?.[0];
                if (!file) return;
                try {
                  change({ logo: await readLogo(file) });
                } catch {
                  setError("This image could not be read. Use a PNG, JPG or WebP file.");
                }
              }}
            />
          </label>
        )}
      </div>

      {error && <p role="alert" className="rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-700">{error}</p>}
      <div className="flex flex-wrap gap-3">
        <button type="button" className="btn-primary" disabled={busy} onClick={() => void create()}>
          {busy ? "Working…" : "Create invoice"}
        </button>
        <button
          type="button"
          className="btn-secondary"
          onClick={() => {
            if (!window.confirm("Clear everything in this invoice?")) return;
            clear();
            setPdf(null);
            setError("");
          }}
        >
          Clear form
        </button>
      </div>
      {pdf && <PdfResult bytes={pdf} fileName={`${(invoice.number || "invoice").replace(/[^\p{L}\p{N}_-]+/gu, "-")}.pdf`} />}
      <p className="text-sm text-slate-600">Your entries are kept in this browser for next time. Use Clear form on a shared computer.</p>
    </div>
  );
}
