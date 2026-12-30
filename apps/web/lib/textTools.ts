/**
 * Text, code, date and number tools. Pure functions without browser APIs, so the tests can run them in Node.
 * A problem with the input is thrown as an Error whose message is shown to the visitor.
 */
type Input = Record<string, unknown>;

const text = (value: unknown) => String(value ?? "");
const fail = (message: string): never => {
  throw new Error(message);
};

function required(value: unknown, message: string) {
  const source = text(value);
  if (!source.trim()) fail(message);
  return source;
}

function number(value: unknown, label: string) {
  const parsed = Number(text(value).trim() || Number.NaN);
  if (!Number.isFinite(parsed)) fail(`${label} must be a number.`);
  return parsed;
}

const clamp = (value: number, min: number, max: number) => Math.min(max, Math.max(min, value));

/** Rounds for display without binary noise such as 0.30000000000000004. */
export function tidy(value: number, digits = 10) {
  if (value === 0) return "0";
  return Number(value.toPrecision(digits)).toLocaleString("en-US", { maximumFractionDigits: 12, useGrouping: false });
}

const money = (value: number) => value.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 });

/* ---------------------------------- Dates --------------------------------- */

const DAY = 86_400_000;

export function parseDate(value: unknown, label: string) {
  const source = text(value).trim();
  const date = new Date(`${source}T00:00:00.000Z`);
  if (!/^\d{4}-\d{2}-\d{2}$/.test(source) || Number.isNaN(date.getTime()) || date.toISOString().slice(0, 10) !== source) {
    fail(`${label} is not a valid date.`);
  }
  return date;
}

function longDate(date: Date) {
  return date.toLocaleDateString("en-GB", { weekday: "long", day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });
}

/** Same day in another month. 31 January plus one month is the last day of February. */
function addMonths(date: Date, months: number) {
  const target = new Date(Date.UTC(date.getUTCFullYear(), date.getUTCMonth() + months, 1));
  const lastDay = new Date(Date.UTC(target.getUTCFullYear(), target.getUTCMonth() + 1, 0)).getUTCDate();
  target.setUTCDate(Math.min(date.getUTCDate(), lastDay));
  return target;
}

export function dateParts(from: Date, to: Date) {
  const [start, end] = from <= to ? [from, to] : [to, from];
  let months = (end.getUTCFullYear() - start.getUTCFullYear()) * 12 + end.getUTCMonth() - start.getUTCMonth();
  if (addMonths(start, months) > end) months -= 1;
  const days = Math.round((end.getTime() - addMonths(start, months).getTime()) / DAY);
  return { years: Math.floor(months / 12), months: months % 12, days };
}

const parts = ({ years, months, days }: ReturnType<typeof dateParts>) => `${years} years, ${months} months, ${days} days`;

function ageCalculator(input: Input) {
  const birth = parseDate(input.dob, "The date of birth");
  const now = new Date();
  const asOf = text(input.asOf).trim()
    ? parseDate(input.asOf, "The second date")
    : new Date(Date.UTC(now.getFullYear(), now.getMonth(), now.getDate()));
  if (birth > asOf) fail("The date of birth is after the date you compare it with.");
  const age = dateParts(birth, asOf);
  return [
    `Age: ${parts(age)}`,
    `Total Months: ${age.years * 12 + age.months}`,
    `Total Days: ${Math.round((asOf.getTime() - birth.getTime()) / DAY)}`
  ].join("\n");
}

function dateDifference(input: Input) {
  const from = parseDate(input.fromDate, "The first date");
  const to = parseDate(input.toDate, "The second date");
  const days = Math.abs(Math.round((to.getTime() - from.getTime()) / DAY));
  return [`Difference: ${parts(dateParts(from, to))}`, `Total Days: ${days}`, `Total Weeks: ${(days / 7).toFixed(2)}`].join("\n");
}

function dateCalculator(input: Input) {
  const start = parseDate(input.startDate, "The start date");
  const sign = text(input.operation) === "subtract" ? -1 : 1;
  const amount = number(input.amount, "The amount");
  if (!Number.isInteger(amount) || amount < 0) fail("The amount must be a whole number, such as 30.");
  if (amount > 100_000) fail("The amount can be at most 100,000.");
  const unit = text(input.unit) || "days";

  let result = start;
  if (unit === "months") result = addMonths(start, sign * amount);
  else if (unit === "years") result = addMonths(start, sign * amount * 12);
  else if (unit === "weeks") result = new Date(start.getTime() + sign * amount * 7 * DAY);
  else if (unit === "working days") {
    let left = amount;
    while (left > 0) {
      result = new Date(result.getTime() + sign * DAY);
      if (result.getUTCDay() !== 0 && result.getUTCDay() !== 6) left -= 1;
    }
  } else result = new Date(start.getTime() + sign * amount * DAY);

  if (Number.isNaN(result.getTime()) || result.getUTCFullYear() < 1 || result.getUTCFullYear() > 9999) {
    fail("That date is out of range. Use a smaller amount.");
  }
  return [
    `Result: ${longDate(result)}`,
    `Date: ${result.toISOString().slice(0, 10)}`,
    `Start: ${longDate(start)}`,
    `Calendar days between: ${Math.abs(Math.round((result.getTime() - start.getTime()) / DAY))}`
  ].join("\n");
}

/* --------------------------------- Numbers -------------------------------- */

function percentage(input: Input) {
  const value = number(input.value, "The value");
  const total = number(input.total, "The total");
  if (total === 0) fail("The total cannot be zero.");
  return [`${tidy(value)} is ${((value / total) * 100).toFixed(2)}% of ${tidy(total)}`, `Formula: (${tidy(value)} / ${tidy(total)}) * 100`].join("\n");
}

function discount(input: Input) {
  const price = number(input.originalPrice, "The price");
  const percent = number(input.discountPercent, "The discount");
  if (price < 0) fail("The price cannot be negative.");
  if (percent < 0 || percent > 100) fail("The discount must be between 0 and 100 percent.");
  const saved = (price * percent) / 100;
  return [`Final Price: ${(price - saved).toFixed(2)}`, `You Save: ${saved.toFixed(2)}`].join("\n");
}

function loanEmi(input: Input) {
  const principal = number(input.principal, "The loan amount");
  const annual = number(input.annualRate, "The interest rate");
  const tenure = number(input.tenureMonths, "The tenure");
  const months = Math.round(text(input.tenureUnit) === "years" ? tenure * 12 : tenure);
  if (principal <= 0 || months <= 0) fail("The loan amount and the tenure must be greater than zero.");
  if (annual < 0 || annual > 100) fail("The annual interest rate must be between 0 and 100.");
  if (months > 1200) fail("The tenure can be at most 100 years.");
  const rate = annual / 1200;
  const emi = rate === 0 ? principal / months : (principal * rate * (1 + rate) ** months) / ((1 + rate) ** months - 1);
  return [
    `Monthly EMI: ${emi.toFixed(2)}`,
    `Tenure Considered: ${months} months`,
    `Total Interest: ${(emi * months - principal).toFixed(2)}`,
    `Total Payment: ${(emi * months).toFixed(2)}`
  ].join("\n");
}

function salary(input: Input) {
  const amount = number(input.amount, "The pay");
  if (amount <= 0) fail("The pay must be greater than zero.");
  const optional = (value: unknown, label: string, fallback: number, min: number, max: number) => {
    const parsed = text(value).trim() ? number(value, label) : fallback;
    if (parsed < min || parsed > max) fail(`${label} must be between ${min} and ${max}.`);
    return parsed;
  };
  const hours = optional(input.hoursPerWeek, "Hours per week", 40, 1, 168);
  const days = optional(input.daysPerWeek, "Days per week", 5, 1, 7);
  const weeks = optional(input.weeksPerYear, "Paid weeks per year", 52, 1, 52);
  const deduction = optional(input.deductionPercent, "The deduction", 0, 0, 100);

  const perYear: Record<string, number> = { hour: hours * weeks, day: days * weeks, week: weeks, month: 12, year: 1 };
  const annual = amount * (perYear[text(input.period)] || 1);
  const rows = [
    ["Year", annual],
    ["Month", annual / 12],
    ["Week", annual / weeks],
    ["Day", annual / (days * weeks)],
    ["Hour", annual / (hours * weeks)]
  ] as const;
  const table = (factor: number) => rows.map(([label, value]) => `Per ${label}: ${money(value * factor)}`);
  return [
    deduction ? "Before deductions" : "Pay",
    ...table(1),
    ...(deduction ? ["", `After ${tidy(deduction)}% deductions`, ...table(1 - deduction / 100)] : []),
    "",
    `Based on ${tidy(hours)} hours and ${tidy(days)} days a week, ${tidy(weeks)} paid weeks a year.`
  ].join("\n");
}

/** Factor to the base unit of each group. The factors are the exact definitions, not rounded values. */
const units: Record<string, Record<string, number>> = {
  length: {
    millimetre: 0.001, centimetre: 0.01, metre: 1, kilometre: 1000, inch: 0.0254, foot: 0.3048, yard: 0.9144, mile: 1609.344,
    "nautical mile": 1852
  },
  weight: {
    milligram: 1e-6, gram: 0.001, kilogram: 1, "metric ton": 1000, ounce: 0.028349523125, pound: 0.45359237, stone: 6.35029318,
    "US ton": 907.18474
  },
  volume: {
    millilitre: 0.001, litre: 1, "cubic metre": 1000, "US teaspoon": 0.00492892159375, "US tablespoon": 0.01478676478125,
    "US fluid ounce": 0.0295735295625, "US cup": 0.2365882365, "US pint": 0.473176473, "US gallon": 3.785411784,
    "UK pint": 0.56826125, "UK gallon": 4.54609
  },
  area: {
    "square centimetre": 0.0001, "square metre": 1, hectare: 10_000, "square kilometre": 1e6, "square inch": 0.00064516,
    "square foot": 0.09290304, "square yard": 0.83612736, acre: 4046.8564224, "square mile": 2_589_988.110336
  },
  speed: { "metre per second": 1, "kilometre per hour": 1 / 3.6, "mile per hour": 0.44704, knot: 1852 / 3600 },
  data: { bit: 0.125, byte: 1, kilobyte: 1e3, megabyte: 1e6, gigabyte: 1e9, terabyte: 1e12, kibibyte: 1024, mebibyte: 1024 ** 2, gibibyte: 1024 ** 3, tebibyte: 1024 ** 4 },
  time: { millisecond: 0.001, second: 1, minute: 60, hour: 3600, day: 86_400, week: 604_800 }
};
const temperatures = ["Celsius", "Fahrenheit", "Kelvin"];
/** Unit names by group, for the menus of the converter. */
export const unitGroups: Record<string, string[]> = {
  ...Object.fromEntries(Object.entries(units).map(([group, members]) => [group[0].toUpperCase() + group.slice(1), Object.keys(members)])),
  Temperature: temperatures
};

function toCelsius(value: number, unit: string) {
  return unit === "Fahrenheit" ? ((value - 32) * 5) / 9 : unit === "Kelvin" ? value - 273.15 : value;
}

export function convertUnit(value: number, from: string, to: string) {
  if (temperatures.includes(from) && temperatures.includes(to)) {
    const celsius = toCelsius(value, from);
    if (celsius < -273.15 - 1e-9) fail("That is below absolute zero (-273.15 °C).");
    return to === "Fahrenheit" ? (celsius * 9) / 5 + 32 : to === "Kelvin" ? celsius + 273.15 : celsius;
  }
  const group = Object.entries(units).find(([, members]) => from in members);
  if (!group || !(to in group[1])) {
    return fail(`${from || "This unit"} cannot be converted to ${to || "nothing"}. Choose two units of the same kind, such as inch and centimetre.`);
  }
  return (value * group[1][from]) / group[1][to];
}

function unitConverter(input: Input) {
  const value = number(input.value, "The value");
  const from = text(input.from);
  const to = text(input.to);
  const result = convertUnit(value, from, to);
  const lines = [`${tidy(value)} ${from} = ${tidy(result)} ${to}`];
  if (!temperatures.includes(from)) lines.push(`1 ${from} = ${tidy(convertUnit(1, from, to))} ${to}`);
  return lines.join("\n");
}

/** Random whole number from 0 to max - 1 without bias. */
export function randomInt(max: number) {
  if (max > 2 ** 32) return Math.floor(Math.random() * max);
  const limit = 2 ** 32 - (2 ** 32 % max);
  const buffer = new Uint32Array(1);
  do crypto.getRandomValues(buffer);
  while (buffer[0] >= limit);
  return buffer[0] % max;
}

function randomNumbers(input: Input) {
  const low = text(input.min).trim() ? number(input.min, "The minimum") : 1;
  const high = text(input.max).trim() ? number(input.max, "The maximum") : 100;
  const count = clamp(Math.floor(Number(input.count) || 1), 1, 100);
  const decimal = text(input.mode) === "decimal";
  const unique = text(input.unique) === "yes";
  const precision = decimal ? clamp(Math.floor(text(input.decimals).trim() ? Number(input.decimals) || 0 : 2), 0, 8) : 0;
  if (low > high) fail("The minimum is larger than the maximum.");

  const step = 10 ** precision;
  const first = Math.ceil(low * step - 1e-9);
  const span = Math.floor(high * step + 1e-9) - first + 1;
  if (span < 1) fail("There is no whole number in this range. Try a wider range or decimal mode.");
  if (span > Number.MAX_SAFE_INTEGER) fail("This range is too large. Use smaller numbers or fewer decimals.");
  if (unique && span < count) fail(`This range has only ${span} different numbers. Ask for fewer, or allow repeats.`);

  const picked: number[] = [];
  const seen = new Set<number>();
  while (picked.length < count) {
    const next = first + randomInt(span);
    if (unique && seen.has(next)) continue;
    seen.add(next);
    picked.push(next);
  }
  return picked.map((value) => (value / step).toFixed(precision)).join("\n");
}

/* ---------------------------------- Text ---------------------------------- */

const wordsOf = (source: string) => source.trim().split(/\s+/).filter(Boolean);
const searchWords = (source: string) => source.toLowerCase().match(/[\p{L}\p{M}\p{N}]+/gu) || [];

/** Counts what a reader sees as one character: a family emoji is 1, not 11. */
export function graphemes(source: string) {
  if (typeof Intl !== "undefined" && "Segmenter" in Intl) {
    let count = 0;
    for (const _ of new Intl.Segmenter("en", { granularity: "grapheme" }).segment(source)) count += 1;
    return count;
  }
  return Array.from(source).length;
}

function wordCounter(input: Input) {
  const source = text(input.text);
  const words = wordsOf(source).length;
  const sentences = source.split(/[.!?。！？।]+/).filter((part) => part.trim()).length;
  const paragraphs = source.split(/\n\s*\n/).filter((part) => part.trim()).length;
  return [
    `Words: ${words}`,
    `Characters: ${source.length}`,
    `Characters (No Spaces): ${source.replace(/\s/g, "").length}`,
    `Sentences: ${sentences}`,
    `Paragraphs: ${paragraphs}`,
    `Estimated Read Time: ${words ? Math.max(1, Math.ceil(words / 200)) : 0} min`
  ].join("\n");
}

const GSM = /^[\n\r @£$¥èéùìòÇØøÅåΔ_ΦΓΛΩΠΨΣΘΞÆæßÉ!"#¤%&'()*+,\-./0-9:;<=>?¡A-ZÄÖÑÜ§¿a-zäöñüà^{}\\[~\]|€]*$/;

export function smsParts(source: string) {
  if (!source) return 0;
  const plain = GSM.test(source);
  // Characters such as { and € take two places in the GSM alphabet.
  const length = plain ? source.length + (source.match(/[\^{}\\[~\]|€]/g) || []).length : source.length;
  const [single, multi] = plain ? [160, 153] : [70, 67];
  return length <= single ? 1 : Math.ceil(length / multi);
}

function characterCounter(input: Input) {
  const source = text(input.text);
  const total = graphemes(source);
  const count = (pattern: RegExp) => (source.match(pattern) || []).length;
  const limits: Array<[string, number]> = [
    ["Page title in search results, about", 60],
    ["Meta description, about", 160],
    ["Instagram bio", 150],
    ["X post", 280],
    ["Instagram caption", 2200]
  ];
  return [
    `Characters: ${total}`,
    `Characters without spaces: ${graphemes(source.replace(/\s/g, ""))}`,
    `Letters: ${count(/\p{L}/gu)}`,
    `Digits: ${count(/\p{Nd}/gu)}`,
    `Spaces: ${count(/[^\S\r\n]/g)}`,
    `Words: ${wordsOf(source).length}`,
    `Lines: ${source ? source.split(/\r\n|\r|\n/).length : 0}`,
    `Size in UTF-8: ${new TextEncoder().encode(source).length} bytes`,
    `SMS messages needed: ${smsParts(source)}`,
    "",
    "Common limits",
    ...limits.map(([label, limit]) => `${label} ${limit}: ${total <= limit ? `${limit - total} left` : `${total - limit} over`}`)
  ].join("\n");
}

const upperFirst = (word: string) => word.charAt(0).toUpperCase() + word.slice(1);

function changeCase(input: Input) {
  const source = text(input.text);
  const joined = () => source.toLowerCase().match(/[\p{L}\p{M}\p{N}]+/gu) || [];
  switch (text(input.mode)) {
    case "upper":
      return source.toUpperCase();
    case "lower":
      return source.toLowerCase();
    case "sentence":
      return source.toLowerCase().replace(/(^\s*|[.!?]\s+|\n\s*)(\p{Ll})/gu, (_, before: string, letter: string) => before + letter.toUpperCase());
    case "camel":
      return joined().map((word, index) => (index ? upperFirst(word) : word)).join("");
    case "pascal":
      return joined().map(upperFirst).join("");
    default:
      return source.toLowerCase().replace(/(^|\s)(\S)/g, (_, before: string, letter: string) => before + letter.toUpperCase());
  }
}

function removeDuplicateLines(input: Input) {
  const source = required(input.text, "Paste some lines first.");
  const lines = source.split(/\r\n|\r|\n/);
  const ignoreCase = text(input.ignoreCase) === "yes";
  // Trimming is the default, because an invisible space at the end of a line is rarely a real difference.
  const trim = text(input.trimSpaces) !== "no";
  const dropEmpty = text(input.removeEmpty) === "yes";
  const seen = new Set<string>();
  let kept = lines.flatMap((original) => {
    const line = trim ? original.trim() : original;
    if (!line.trim()) return dropEmpty ? [] : [line];
    const key = ignoreCase ? line.toLowerCase() : line;
    if (seen.has(key)) return [];
    seen.add(key);
    return [line];
  });
  const order = text(input.order);
  if (order === "A to Z" || order === "Z to A") {
    const collator = new Intl.Collator("en", { numeric: true, sensitivity: "base" });
    kept = kept.sort((a, b) => (order === "A to Z" ? collator.compare(a, b) : collator.compare(b, a)));
  }
  return kept.join("\n");
}

type DiffLine = { type: " " | "+" | "-"; line: string };

/** Myers' shortest edit script on lines. */
export function diffLines(before: string[], after: string[], same: (a: string, b: string) => boolean): DiffLine[] {
  let start = 0;
  while (start < before.length && start < after.length && same(before[start], after[start])) start += 1;
  let endA = before.length;
  let endB = after.length;
  while (endA > start && endB > start && same(before[endA - 1], after[endB - 1])) {
    endA -= 1;
    endB -= 1;
  }
  const a = before.slice(start, endA);
  const b = after.slice(start, endB);
  const max = a.length + b.length;
  const limit = Math.min(max, 2500);
  const trace: Int32Array[] = [];
  let frontier = new Int32Array(2 * limit + 3);
  const offset = limit + 1;
  let done = max === 0;

  for (let d = 0; d <= limit && !done; d += 1) {
    trace.push(frontier.slice(offset - d - 1, offset + d + 2));
    for (let k = -d; k <= d; k += 2) {
      const down = k === -d || (k !== d && frontier[offset + k - 1] < frontier[offset + k + 1]);
      let x = down ? frontier[offset + k + 1] : frontier[offset + k - 1] + 1;
      let y = x - k;
      while (x < a.length && y < b.length && same(a[x], b[y])) {
        x += 1;
        y += 1;
      }
      frontier[offset + k] = x;
      if (x >= a.length && y >= b.length) {
        done = true;
        break;
      }
    }
  }
  if (!done) fail("These texts are too different to compare line by line. Compare them in smaller parts.");

  const middle: DiffLine[] = [];
  let x = a.length;
  let y = b.length;
  for (let d = trace.length - 1; d >= 0; d -= 1) {
    const row = trace[d];
    const at = (k: number) => row[k + d + 1];
    const k = x - y;
    const down = k === -d || (k !== d && at(k - 1) < at(k + 1));
    const previousK = down ? k + 1 : k - 1;
    const previousX = d === 0 ? 0 : at(previousK);
    const previousY = d === 0 ? 0 : previousX - previousK;
    while (x > previousX && y > previousY && x > 0 && y > 0 && same(a[x - 1], b[y - 1])) {
      middle.push({ type: " ", line: b[y - 1] });
      x -= 1;
      y -= 1;
    }
    if (d > 0) {
      if (down) middle.push({ type: "+", line: b[previousY] });
      else middle.push({ type: "-", line: a[previousX] });
      x = previousX;
      y = previousY;
    }
  }
  const unchanged = (line: string): DiffLine => ({ type: " ", line });
  return [...before.slice(0, start).map(unchanged), ...middle.reverse(), ...before.slice(endA).map(unchanged)];
}

function textDiff(input: Input) {
  const split = (value: unknown) => (text(value) ? text(value).split(/\r\n|\r|\n/) : []);
  const before = split(input.original);
  const after = split(input.changed);
  if (!before.length && !after.length) fail("Paste the two texts first.");
  if (before.length > 20_000 || after.length > 20_000) fail("Each text can have up to 20,000 lines.");
  const ignoreCase = text(input.ignoreCase) === "yes";
  const ignoreSpaces = text(input.ignoreSpaces) === "yes";
  const normal = (line: string) => {
    const spaced = ignoreSpaces ? line.replace(/\s+/g, " ").trim() : line;
    return ignoreCase ? spaced.toLowerCase() : spaced;
  };
  const result = diffLines(before, after, (a, b) => normal(a) === normal(b));
  const added = result.filter((item) => item.type === "+").length;
  const removed = result.filter((item) => item.type === "-").length;
  if (!added && !removed) return "The two texts are the same.";
  return [`${added} added, ${removed} removed, ${result.length - added - removed} unchanged lines`, "", ...result.map((item) => `${item.type} ${item.line}`)].join("\n");
}

const LOREM = (
  "lorem ipsum dolor sit amet consectetur adipiscing elit sed do eiusmod tempor incididunt ut labore et dolore magna aliqua " +
  "ut enim ad minim veniam quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat " +
  "duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur " +
  "excepteur sint occaecat cupidatat non proident sunt in culpa qui officia deserunt mollit anim id est laborum"
).split(" ");

function lorem(input: Input) {
  const count = clamp(Math.floor(Number(input.length) || 20), 1, 1000);
  return `${upperFirst(Array.from({ length: count }, (_, index) => LOREM[index % LOREM.length]).join(" "))}.`;
}

function keywordDensity(input: Input) {
  const words = searchWords(required(input.text, "Paste some text first."));
  const total = words.length || 1;
  const keyword = text(input.keyword).toLowerCase().trim();
  if (keyword) {
    const phrase = searchWords(keyword);
    const count = phrase.length ? words.filter((_, index) => phrase.every((part, offset) => words[index + offset] === part)).length : 0;
    return `Keyword: ${keyword}\nCount: ${count}\nTotal Words: ${words.length}\nDensity: ${((count / total) * 100).toFixed(2)}%`;
  }
  const counts = new Map<string, number>();
  for (const word of words) if (word.length >= 3) counts.set(word, (counts.get(word) || 0) + 1);
  const top = Array.from(counts)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 12)
    .map(([word, count]) => `${word}: ${((count / total) * 100).toFixed(2)}% (${count})`);
  return [`Total Words: ${words.length}`, "Top Keyword Density:", ...top].join("\n");
}

function compareSentences(input: Input) {
  const sentences = (value: string) => value.split(/[.!?]+/).map((part) => part.trim()).filter((part) => part.length > 12);
  const source = sentences(required(input.text, "Paste the text you want to check."));
  const reference = text(input.referenceText).trim();
  const percent = (part: number) => (source.length ? Math.round((part / source.length) * 100) : 0);
  if (reference) {
    const known = new Set(sentences(reference));
    const matched = source.filter((sentence) => known.has(sentence));
    return [
      `Estimated Similarity Score: ${percent(matched.length)}%`,
      `Matched Sentences: ${matched.length}`,
      matched.length ? `Example Match: ${matched[0].slice(0, 120)}` : "No direct sentence-level match found."
    ].join("\n");
  }
  const counts = new Map<string, number>();
  for (const sentence of source) counts.set(sentence, (counts.get(sentence) || 0) + 1);
  const repeated = Array.from(counts).filter(([, count]) => count > 1);
  return [
    `Estimated Similarity Score: ${percent(repeated.reduce((sum, [, count]) => sum + count - 1, 0))}%`,
    `Repeated Sentences Detected: ${repeated.length}`,
    repeated.length ? `Top Repeated Sentence: ${repeated[0][0].slice(0, 120)}` : "No significant repeated sentences detected."
  ].join("\n");
}

/* ----------------------------------- SEO ---------------------------------- */

const escapeMarkup = (value: string) =>
  value.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&apos;");

function metaTags(input: Input) {
  const clean = (value: unknown) => escapeMarkup(text(value).trim()).replace(/&apos;/g, "'");
  const title = clean(input.title) || "Untitled Page";
  const description = clean(input.description);
  const keywords = clean(input.keywords);
  const url = clean(input.url) || "https://example.com";
  return [
    `<title>${title}</title>`,
    `<meta name="description" content="${description}" />`,
    ...(keywords ? [`<meta name="keywords" content="${keywords}" />`] : []),
    `<link rel="canonical" href="${url}" />`,
    `<meta property="og:title" content="${title}" />`,
    `<meta property="og:description" content="${description}" />`,
    `<meta property="og:url" content="${url}" />`
  ].join("\n");
}

function analyzeMetaTags(input: Input) {
  const source = required(input.html, "Paste the HTML of a page first.");
  const tags = source.match(/<(?:meta|link)\b[^>]*>/gi) || [];
  // The order of the attributes in a tag does not matter.
  const has = (attribute: string, value: string) => tags.some((tag) => new RegExp(`\\b${attribute}\\s*=\\s*["']?${value}["'\\s/>]`, "i").test(tag));
  const checks: Array<[string, boolean]> = [
    ["Title Tag", /<title\b[^>]*>\s*[^<\s][\s\S]*?<\/title>/i.test(source)],
    ["Meta Description", has("name", "description")],
    ["Meta Keywords", has("name", "keywords")],
    ["Canonical URL", has("rel", "canonical")],
    ["OpenGraph Title", has("property", "og:title")],
    ["OpenGraph Description", has("property", "og:description")]
  ];
  const score = Math.round((checks.filter(([, ok]) => ok).length / checks.length) * 100);
  return [`Meta SEO Score: ${score}/100`, ...checks.map(([label, ok]) => `${label}: ${ok ? "Present" : "Missing"}`)].join("\n");
}

function sitemapFile(input: Input) {
  const domain = required(input.domain, "Enter your domain first.").trim();
  let host = "";
  try {
    host = new URL(/^https?:\/\//i.test(domain) ? domain : `https://${domain}`).host;
  } catch {
    fail("That is not a valid domain. Use a form such as example.com.");
  }
  const priority = clamp(Number.isNaN(parseFloat(text(input.priority))) ? 0.8 : parseFloat(text(input.priority)), 0, 1).toFixed(1);
  const frequencies = ["always", "hourly", "daily", "weekly", "monthly", "yearly", "never"];
  const frequency = frequencies.includes(text(input.changefreq)) ? text(input.changefreq) : "weekly";
  const paths = text(input.urls)
    .split("\n")
    .map((line) => line.trim())
    .filter(Boolean)
    .map((line) => line.replace(/^https?:\/\/[^/]+/i, "") || "/")
    .map((path) => (path.startsWith("/") ? path : `/${path}`));
  const unique = Array.from(new Set(["/", ...paths])).slice(0, 50_000);
  return [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    ...unique.flatMap((path) => [
      "  <url>",
      `    <loc>${escapeMarkup(`https://${host}${path}`)}</loc>`,
      `    <changefreq>${frequency}</changefreq>`,
      `    <priority>${priority}</priority>`,
      "  </url>"
    ]),
    "</urlset>"
  ].join("\n");
}

/* ---------------------------------- Code ---------------------------------- */

const RAW_TAGS = new Set(["pre", "textarea", "script", "style"]);
const VOID_TAGS = new Set("area base br col embed hr img input link meta source track wbr".split(" "));
const INLINE_TAGS = new Set(
  "a abbr audio b bdi bdo br button canvas cite code data del dfn em i iframe img input ins kbd label map mark meter noscript object output picture progress q ruby s samp select small span strong sub sup svg textarea time u var video wbr".split(" ")
);

type HtmlToken = { kind: "text" | "comment" | "doctype" | "open" | "close" | "raw"; value: string; name: string };

/** Splits HTML into tags and text. The content of pre, textarea, script and style stays in one untouched token. */
export function tokenizeHtml(source: string): HtmlToken[] {
  const tokens: HtmlToken[] = [];
  const pattern = /<!--[\s\S]*?(?:-->|$)|<![^>]*>|<(\/?)([a-zA-Z][^\s/>]*)(?:"[^"]*"|'[^']*'|[^"'>])*>/g;
  let last = 0;
  let match: RegExpExecArray | null;
  while ((match = pattern.exec(source))) {
    if (match.index > last) tokens.push({ kind: "text", value: source.slice(last, match.index), name: "" });
    last = pattern.lastIndex;
    const name = (match[2] || "").toLowerCase();
    if (!name) {
      tokens.push({ kind: match[0].startsWith("<!--") ? "comment" : "doctype", value: match[0], name });
    } else if (!match[1] && RAW_TAGS.has(name) && !match[0].endsWith("/>")) {
      const close = new RegExp(`</${name}\\s*>`, "gi");
      close.lastIndex = last;
      const end = close.exec(source) ? close.lastIndex : source.length;
      tokens.push({ kind: "raw", value: source.slice(match.index, end), name });
      last = pattern.lastIndex = end;
    } else {
      tokens.push({ kind: match[1] ? "close" : "open", value: match[0], name });
    }
  }
  if (last < source.length) tokens.push({ kind: "text", value: source.slice(last), name: "" });
  return tokens;
}

const isInline = (token?: HtmlToken) => Boolean(token) && (token!.kind === "text" || INLINE_TAGS.has(token!.name));
const tidyTag = (tag: string) =>
  tag.replace(/"[^"]*"|'[^']*'|\s+/g, (part) => (/^\s/.test(part) ? " " : part)).replace(/ (\/?>)$/, "$1");

export function minifyHtml(source: string) {
  const tokens = tokenizeHtml(source).filter((token) => token.kind !== "comment" || /^<!--\s*(\[if|<!\[endif)/i.test(token.value));
  return tokens
    .map((token, index) => {
      if (token.kind === "raw" || token.kind === "comment") return token.value;
      if (token.kind !== "text") return tidyTag(token.value);
      let value = token.value.replace(/[ \t\r\n\f]+/g, " ");
      // Spaces next to a block element are never shown. Next to a link or bold text they are.
      if (!isInline(tokens[index - 1])) value = value.replace(/^ /, "");
      if (!isInline(tokens[index + 1])) value = value.replace(/ $/, "");
      return value;
    })
    .join("");
}

export function formatHtml(source: string, indent = "  ") {
  const lines: Array<{ depth: number; value: string; inline: boolean }> = [];
  const open: Array<{ name: string; line: number }> = [];
  let run = "";
  const add = (value: string, inline = false) => lines.push({ depth: open.length, value, inline });
  const flush = () => {
    const value = run.replace(/[ \t\r\n\f]+/g, " ").trim();
    if (value) add(value, true);
    run = "";
  };

  for (const token of tokenizeHtml(source)) {
    if (token.kind === "text") run += token.value;
    else if (token.kind !== "raw" && INLINE_TAGS.has(token.name)) run += tidyTag(token.value);
    else if (token.kind === "close") {
      flush();
      const index = open.map((item) => item.name).lastIndexOf(token.name);
      if (index < 0) {
        add(token.value);
        continue;
      }
      const start = open[index].line;
      open.length = index;
      const inside = lines.slice(start + 1);
      // <li>Short text</li> is easier to read on one line.
      const fits = inside.length === 1 && inside[0].inline && lines[start].value.length + inside[0].value.length < 90;
      if (!inside.length || fits) {
        lines.length = start + 1;
        lines[start].value += (fits ? inside[0].value : "") + token.value;
      } else add(token.value);
    } else {
      flush();
      add(token.kind === "open" ? tidyTag(token.value) : token.value.trim());
      if (token.kind === "open" && !VOID_TAGS.has(token.name) && !token.value.endsWith("/>")) {
        open.push({ name: token.name, line: lines.length - 1 });
      }
    }
  }
  flush();
  return lines.map((line) => indent.repeat(line.depth) + line.value).join("\n");
}

/** Removes comments and spaces that have no meaning. Strings, urls and calc() are left alone. */
export function minifyCss(source: string) {
  const tokens = source.match(/\/\*[\s\S]*?(?:\*\/|$)|"(?:\\[\s\S]|[^"\\])*"|'(?:\\[\s\S]|[^'\\])*'|url\(\s*[^"')\s][^)]*\)|\s+|[{};,>:]|[^\s{};,>:"'/]+|[\s\S]/gi) || [];
  let out = "";
  let space = false;
  for (const token of tokens) {
    if (token.startsWith("/*")) {
      // "a/**/b" are two tokens, so a comment counts as a space.
      if (token.startsWith("/*!")) out += token;
      else space = true;
      continue;
    }
    if (/^\s/.test(token)) {
      space = true;
      continue;
    }
    // A space before ":" matters: "nav :hover" and "nav:hover" select different elements.
    if (space && out && !/[{};,>:]$/.test(out) && !/^[{};,>]/.test(token)) out += " ";
    space = false;
    if (token === "}") out = out.replace(/;+$/, "");
    if (token === ";" && /[{;]$/.test(out)) continue;
    out += token;
  }
  return out.trim();
}

function validateJson(input: Input) {
  const source = required(input.json, "Paste some JSON first.");
  try {
    const value: unknown = JSON.parse(source);
    let objects = 0;
    let arrays = 0;
    let keys = 0;
    let deepest = 0;
    const stack: Array<[unknown, number]> = [[value, 1]];
    while (stack.length) {
      const [item, depth] = stack.pop()!;
      if (item === null || typeof item !== "object") continue;
      deepest = Math.max(deepest, depth);
      if (Array.isArray(item)) arrays += 1;
      else {
        objects += 1;
        keys += Object.keys(item).length;
      }
      for (const child of Object.values(item)) stack.push([child, depth + 1]);
    }
    const kind = Array.isArray(value) ? `array with ${value.length} items` : value === null ? "null" : typeof value;
    return ["Valid JSON", `Top level: ${kind}`, `Objects: ${objects}`, `Arrays: ${arrays}`, `Keys: ${keys}`, `Deepest level: ${deepest}`].join("\n");
  } catch (error) {
    const message = error instanceof Error ? error.message : "The text could not be read.";
    const position = jsonErrorPosition(source, message);
    if (position === null) return `Invalid JSON\n${message}`;
    const before = source.slice(0, position).split("\n");
    const line = before.length;
    const column = before[line - 1].length + 1;
    const code = source.split("\n")[line - 1];
    const from = Math.max(0, column - 41);
    return ["Invalid JSON", `Line ${line}, column ${column}: ${message}`, "", code.slice(from, column + 39).replace(/\t/g, " "), `${" ".repeat(column - 1 - from)}^`].join("\n");
  }
}

/** Browsers word this differently: Chrome gives a position, Firefox a line and column, Safari neither. */
export function jsonErrorPosition(source: string, message: string) {
  const position = /at position (\d+)/.exec(message);
  if (position) return Number(position[1]);
  const place = /line (\d+) column (\d+)/.exec(message);
  if (place) {
    const lines = source.split("\n");
    return lines.slice(0, Number(place[1]) - 1).reduce((sum, line) => sum + line.length + 1, 0) + Number(place[2]) - 1;
  }
  const token = /Unexpected token '?(.)'?, .*is not valid JSON/.exec(message);
  if (token && source.split(token[1]).length === 2) return source.indexOf(token[1]);
  return /Unexpected end/.test(message) ? source.length : null;
}

function uuids(input: Input) {
  const count = clamp(Math.floor(Number(input.count) || 1), 1, 1000);
  const version = text(input.version) === "v7 (sortable by time)" ? 7 : 4;
  const list = Array.from({ length: count }, () => {
    const bytes = crypto.getRandomValues(new Uint8Array(16));
    if (version === 7) {
      let time = Date.now();
      for (let index = 5; index >= 0; index -= 1) {
        bytes[index] = time % 256;
        time = Math.floor(time / 256);
      }
    }
    bytes[6] = (bytes[6] & 0x0f) | (version << 4);
    bytes[8] = (bytes[8] & 0x3f) | 0x80;
    const hex = Array.from(bytes, (byte) => byte.toString(16).padStart(2, "0")).join("");
    return `${hex.slice(0, 8)}-${hex.slice(8, 12)}-${hex.slice(12, 16)}-${hex.slice(16, 20)}-${hex.slice(20)}`;
  });
  // Values made in the same millisecond have random order, so sort them to keep the promise of v7.
  if (version === 7) list.sort();
  return (text(input.letterCase) === "uppercase" ? list.map((item) => item.toUpperCase()) : list).join("\n");
}

export function md5(source: string) {
  const bytes = new TextEncoder().encode(source);
  const length = (((bytes.length + 8) >> 6) + 1) * 64;
  const view = new DataView(new ArrayBuffer(length));
  bytes.forEach((byte, index) => view.setUint8(index, byte));
  view.setUint8(bytes.length, 0x80);
  view.setUint32(length - 8, (bytes.length * 8) >>> 0, true);
  view.setUint32(length - 4, Math.floor(bytes.length / 2 ** 29), true);
  const shifts = [7, 12, 17, 22, 5, 9, 14, 20, 4, 11, 16, 23, 6, 10, 15, 21];
  const state = [0x67452301, 0xefcdab89, 0x98badcfe, 0x10325476];
  for (let block = 0; block < length; block += 64) {
    let [a, b, c, d] = state;
    for (let i = 0; i < 64; i += 1) {
      const round = i >> 4;
      const mix = round === 0 ? (b & c) | (~b & d) : round === 1 ? (d & b) | (~d & c) : round === 2 ? b ^ c ^ d : c ^ (b | ~d);
      const word = round === 0 ? i : round === 1 ? (5 * i + 1) % 16 : round === 2 ? (3 * i + 5) % 16 : (7 * i) % 16;
      const constant = Math.floor(Math.abs(Math.sin(i + 1)) * 2 ** 32);
      const sum = (a + mix + constant + view.getUint32(block + word * 4, true)) | 0;
      const shift = shifts[round * 4 + (i % 4)];
      [a, d, c, b] = [d, c, b, (b + ((sum << shift) | (sum >>> (32 - shift)))) | 0];
    }
    [a, b, c, d].forEach((value, index) => {
      state[index] = (state[index] + value) | 0;
    });
  }
  const out = new DataView(new ArrayBuffer(16));
  state.forEach((value, index) => out.setInt32(index * 4, value, true));
  return Array.from(new Uint8Array(out.buffer), (byte) => byte.toString(16).padStart(2, "0")).join("");
}

export const textTools: Record<string, (input: Input) => string> = {
  "age-calculator": ageCalculator,
  "date-difference-calculator": dateDifference,
  "date-calculator": dateCalculator,
  "percentage-calculator": percentage,
  "discount-calculator": discount,
  "loan-emi-calculator": loanEmi,
  "salary-calculator": salary,
  "unit-converter": unitConverter,
  "random-number-generator": randomNumbers,
  "word-counter": wordCounter,
  "character-counter": characterCounter,
  "text-case-converter": changeCase,
  "duplicate-line-remover": removeDuplicateLines,
  "text-diff-checker": textDiff,
  "lorem-ipsum-generator": lorem,
  "keyword-density-checker": keywordDensity,
  "plagiarism-checker": compareSentences,
  "meta-tag-generator": metaTags,
  "meta-tag-analyzer": analyzeMetaTags,
  "xml-sitemap-generator": sitemapFile,
  "json-validator": validateJson,
  "uuid-generator": uuids,
  "md5-hash-generator": (input) => md5(text(input.text)),
  "html-formatter": (input) => formatHtml(required(input.text, "Paste some HTML first."), text(input.indent) === "4 spaces" ? "    " : text(input.indent) === "tab" ? "\t" : "  "),
  "html-minifier": (input) => minifyHtml(required(input.text, "Paste some HTML first.")),
  "css-minifier": (input) => minifyCss(required(input.text, "Paste some CSS first."))
};
