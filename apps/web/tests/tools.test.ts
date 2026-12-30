import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { test } from "node:test";
import { invoiceProblem, invoiceTotals, money, type Invoice } from "../lib/invoice";
import { parsePageRanges } from "../lib/pageRanges";
import { textTools, unitGroups } from "../lib/textTools";

const run = (slug: string, input: Record<string, string>) => textTools[slug](input);

test("md5 agrees with Node for all lengths around a block and for Unicode", () => {
  for (const text of ["", "a", "é", "नमस्ते", "👋", ...[54, 55, 56, 57, 63, 64, 65, 119, 120, 128, 1000].map((length) => "x".repeat(length))]) {
    assert.equal(run("md5-hash-generator", { text }), createHash("md5").update(text).digest("hex"));
  }
});

test("minifiers keep the meaning", () => {
  const css = (text: string) => run("css-minifier", { text });
  assert.equal(css("nav :hover { color : red ; }"), "nav :hover{color :red}");
  assert.equal(css("a{width:calc(100% - 2px)}"), "a{width:calc(100% - 2px)}");
  assert.equal(css('a::before{content:"  a ; b  "}'), 'a::before{content:"  a ; b  "}');
  assert.equal(css("/*! licence */ a { }  /* x */"), "/*! licence */ a{}");
  assert.equal(css("@media (min-width: 1px) and (max-width: 2px) { a > b , c { margin: 0 auto } }"), "@media (min-width:1px) and (max-width:2px){a>b,c{margin:0 auto}}");
  const html = (text: string) => run("html-minifier", { text });
  assert.equal(html("<pre>\n a\n  b</pre>"), "<pre>\n a\n  b</pre>");
  assert.equal(html("<p><a>One</a> <a>Two</a></p>"), "<p><a>One</a> <a>Two</a></p>");
  assert.equal(html("<script>\n// note\nrun()\n</script>"), "<script>\n// note\nrun()\n</script>");
});

test("calculators", () => {
  assert.match(run("loan-emi-calculator", { principal: "100000", annualRate: "12", tenureMonths: "12" }), /8,?884\.88/);
  assert.match(run("loan-emi-calculator", { principal: "1200", annualRate: "0", tenureMonths: "12" }), /100\.00/);
  assert.match(run("discount-calculator", { originalPrice: "80", discountPercent: "25" }), /Final Price: 60\.00/);
  assert.match(run("percentage-calculator", { value: "20", total: "80" }), /25/);
  assert.throws(() => run("percentage-calculator", { value: "20", total: "0" }));
  assert.match(run("age-calculator", { dob: "2000-02-29", asOf: "2026-02-27" }), /25 years, 11 months/i);
  assert.match(run("date-calculator", { startDate: "2024-01-31", operation: "add", amount: "1", unit: "months" }), /2024-02-29/);
  assert.match(run("date-calculator", { startDate: "2026-03-07", operation: "add", amount: "1", unit: "working days" }), /2026-03-09/);
  assert.match(run("date-calculator", { startDate: "2026-03-09", operation: "subtract", amount: "1", unit: "working days" }), /2026-03-06/);
  assert.match(run("salary-calculator", { amount: "60000", period: "year" }), /Per Hour: 28\.85/);
  assert.throws(() => run("date-calculator", { startDate: "2026-02-30", operation: "add", amount: "1", unit: "days" }));
});

test("units", () => {
  const convert = (value: string, from: string, to: string) => run("unit-converter", { value, from, to }).split("\n")[0].split(" = ")[1];
  assert.equal(convert("1", "inch", "centimetre"), "2.54 centimetre");
  assert.equal(convert("68", "Fahrenheit", "Celsius"), "20 Celsius");
  assert.equal(convert("-40", "Celsius", "Fahrenheit"), "-40 Fahrenheit");
  assert.equal(convert("500", "gigabyte", "gibibyte"), "465.6612873 gibibyte");
  assert.throws(() => convert("1", "inch", "gram"));
  assert.throws(() => convert("-1", "Kelvin", "Celsius"));
  for (const names of Object.values(unitGroups)) for (const from of names) for (const to of names) assert.ok(convert("300", from, to), `${from} ${to}`);
});

test("text tools", () => {
  assert.match(run("character-counter", { text: "👨‍👩‍👧 é" }), /Characters: 3\n/);
  assert.equal(run("duplicate-line-remover", { text: "b\nB\na\n b", ignoreCase: "yes", trimSpaces: "yes", order: "A to Z" }), "a\nb");
  assert.match(run("text-diff-checker", { original: "a\nb\nc", changed: "a\nx\nc" }), /1 added, 1 removed, 2 unchanged/);
  assert.match(run("json-validator", { json: '{"a": [1, 2]}' }), /^Valid JSON/);
  assert.match(run("json-validator", { json: '{\n"a": 1,\n}' }), /Line 3/);
  const ids = run("uuid-generator", { count: "50", version: "v4 (random)" }).split("\n");
  assert.equal(new Set(ids).size, 50);
  assert.ok(ids.every((id) => /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/.test(id)));
  const sorted = run("uuid-generator", { count: "1", version: "v7 (sortable by time)" });
  assert.equal(Math.abs(parseInt(sorted.replace(/-/g, "").slice(0, 12), 16) - Date.now()) < 5000, true);
});

test("a diff of long texts stays quick", () => {
  const lines = Array.from({ length: 4000 }, (_, index) => `line ${index}`);
  const started = Date.now();
  run("text-diff-checker", { original: lines.join("\n"), changed: lines.map((line, index) => (index % 7 ? line : `${line}!`)).join("\n") });
  assert.ok(Date.now() - started < 3000);
});

test("page ranges", () => {
  assert.deepEqual(parsePageRanges("1-3, 7", 10), [0, 1, 2, 6]);
  assert.throws(() => parsePageRanges("11", 10));
  assert.throws(() => parsePageRanges("x", 10));
});

test("invoice totals add up", () => {
  const item = (quantity: string, price: string) => ({ description: "x", quantity, price });
  assert.deepEqual(invoiceTotals({ items: [item("10", "80")], discount: "5", tax: "20", currency: "USD" }), { lines: [800], subtotal: 800, discount: 40, tax: 152, total: 912 });
  assert.equal(invoiceTotals({ items: [item("3", "0.1"), item("1", "1.005")], discount: "", tax: "", currency: "USD" }).total, 1.31);
  assert.equal(invoiceTotals({ items: [item("1", "99.5")], discount: "", tax: "", currency: "JPY" }).total, 100);
  assert.equal(money(100000, "INR"), "₹1,00,000.00");
  assert.equal(money(5, "INR", "code"), "INR 5.00");
  const invoice = { from: "A", to: "B", items: [item("1", "1")], discount: "", tax: "", issued: "2026-01-02", due: "2026-01-01" } as Invoice;
  assert.match(invoiceProblem(invoice), /due date/);
  assert.equal(invoiceProblem({ ...invoice, due: "2026-02-01" }), "");
});
