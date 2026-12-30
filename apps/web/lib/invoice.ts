/** Invoice data and totals. No browser code, so that it can be tested. */

export type InvoiceItem = { description: string; quantity: string; price: string };
export type Invoice = {
  title: string;
  number: string;
  issued: string;
  due: string;
  currency: string;
  from: string;
  to: string;
  items: InvoiceItem[];
  discount: string;
  taxName: string;
  tax: string;
  notes: string;
  logo: string;
};

export const currencies = ["USD", "EUR", "GBP", "INR", "AED", "AUD", "BRL", "CAD", "CHF", "JPY", "MXN", "NGN", "NZD", "PKR", "SAR", "SGD", "ZAR"];

export const toNumber = (value: string) => {
  const parsed = Number(value.trim() || 0);
  return Number.isFinite(parsed) ? parsed : 0;
};

function formatter(currency: string, display: "symbol" | "code") {
  return new Intl.NumberFormat(currency === "INR" ? "en-IN" : "en-US", { style: "currency", currency, currencyDisplay: display });
}

/** `code` writes INR 100.00 in place of a symbol, which the standard PDF fonts may not contain. */
export function money(value: number, currency: string, display: "symbol" | "code" = "symbol") {
  return formatter(currency, display).format(value).replace(/[\u00a0\u202f]/g, " ");
}

/** Every amount is rounded to the smallest coin before it is added, so the printed lines add up to the printed total. */
export function invoiceTotals(invoice: Pick<Invoice, "items" | "discount" | "tax" | "currency">) {
  const digits = formatter(invoice.currency, "code").resolvedOptions().maximumFractionDigits ?? 2;
  const round = (value: number) => Number(`${Math.round(Number(`${value.toPrecision(15)}e${digits}`))}e-${digits}`);
  const lines = invoice.items.map((item) => round(toNumber(item.quantity) * toNumber(item.price)));
  const subtotal = round(lines.reduce((sum, line) => sum + line, 0));
  const discount = round((subtotal * toNumber(invoice.discount)) / 100);
  const taxable = round(subtotal - discount);
  const tax = round((taxable * toNumber(invoice.tax)) / 100);
  return { lines, subtotal, discount, tax, total: round(taxable + tax) };
}

export function invoiceProblem(invoice: Invoice) {
  if (!invoice.from.trim()) return "Enter your name or business under From.";
  if (!invoice.to.trim()) return "Enter the customer under Bill to.";
  const items = invoice.items.filter((item) => item.description.trim() || item.price.trim());
  if (!items.length) return "Add at least one item.";
  if (items.some((item) => !item.description.trim())) return "Every item needs a description.";
  const percent = (value: string) => toNumber(value) >= 0 && toNumber(value) <= 100;
  if (!percent(invoice.discount) || !percent(invoice.tax)) return "Discount and tax must be between 0 and 100 percent.";
  if (invoice.due && invoice.issued && invoice.due < invoice.issued) return "The due date is before the invoice date.";
  return "";
}
