/** Turns "1-3, 7" into zero-based page indexes, in the order typed. */
export function parsePageRanges(selection: string, totalPages: number): number[] {
  const pages: number[] = [];
  for (const part of selection.split(",").map((item) => item.trim()).filter(Boolean)) {
    const match = part.match(/^(\d+)(?:\s*-\s*(\d+))?$/);
    if (!match) throw new Error(`"${part}" is not a page or range. Use a format such as 1-3, 7.`);
    const start = Number(match[1]);
    const end = Number(match[2] || match[1]);
    if (start < 1 || end < 1 || start > totalPages || end > totalPages) {
      throw new Error(`This PDF has ${totalPages} ${totalPages === 1 ? "page" : "pages"}, so "${part}" is out of range.`);
    }
    const step = start <= end ? 1 : -1;
    for (let page = start; page !== end + step; page += step) if (!pages.includes(page - 1)) pages.push(page - 1);
  }
  if (!pages.length) throw new Error("Enter at least one page, for example 1-3, 7.");
  return pages;
}
