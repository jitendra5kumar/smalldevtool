import { getAudienceCategory, type ToolSummary } from "./categories";

/** Other words people use for a tool, including common Hinglish. Safe to import from client components. */
const aliases: Record<string, string> = {
  "pdf-compressor": "compress pdf reduce size smaller shrink kam chota optimize",
  "merge-pdf": "combine join pdf merger files jodna jode",
  "split-pdf": "separate extract remove delete cut pages alag",
  "online-pdf-editor": "edit pdf text change write sign signature highlight fill form",
  "pdf-to-word-converter": "doc docx convert editable",
  "word-to-pdf-converter": "doc docx convert",
  "pdf-to-jpg-converter": "image photo jpeg png picture convert",
  "jpg-to-pdf-converter": "image photo jpeg png picture convert scan",
  "excel-to-pdf-converter": "xls xlsx sheet spreadsheet convert",
  "powerpoint-to-pdf-converter": "ppt pptx slides presentation convert",
  "compress-image-to-kb": "photo jpg jpeg reduce size kb 20kb 50kb 100kb 200kb kam chota exam form resize",
  "photo-signature-resizer": "passport size photo sign ssc upsc ibps exam form cm mm kb image crop",
  "image-compressor": "photo jpg jpeg png webp compress reduce size smaller shrink optimize kam chota",
  "image-resizer": "photo resize dimensions width height pixels size change chota bada",
  "image-cropper": "photo crop cut trim",
  "image-background-remover": "photo bg remove delete transparent erase hatana hataye",
  "jpg-to-png-converter": "jpeg image photo convert",
  "png-to-jpg-converter": "jpeg image photo convert",
  "webp-to-jpg-converter": "webp to png jpeg image photo convert",
  "image-to-base64-converter": "encode data uri photo",
  "base64-to-image-converter": "decode data uri photo png jpg",
  "favicon-generator": "website icon ico logo",
  "image-color-picker": "photo colour eyedropper hex rgb",
  "color-picker-tool": "colour hex rgb hsl gradient css",
  "color-palette-generator": "colour scheme combination",
  "qr-code-generator": "qrcode barcode scan link upi maker banaye",
  "json-formatter": "beautify pretty viewer parse",
  "json-validator": "lint check syntax error validate parse",
  "html-formatter": "beautify pretty indent unminify code",
  "uuid-generator": "guid unique id v4 v7",
  "text-diff-checker": "compare difference two files changes",
  "duplicate-line-remover": "unique dedupe delete repeated list clean sort",
  "character-counter": "letter count length limit sms twitter akshar",
  "pdf-to-png-converter": "image photo picture convert",
  "png-to-pdf-converter": "image photo picture convert screenshot combine",
  "salary-calculator": "pay wage hourly monthly annual income ctc in hand",
  "unit-converter": "cm inch feet kg pounds lbs celsius fahrenheit litre gallon acre measurement length weight temperature",
  "date-calculator": "add days subtract working business days deadline",
  "invoice-generator": "bill maker gst vat receipt quote billing",
  "resume-builder": "cv maker biodata curriculum vitae job",
  "json-to-csv-converter": "excel table export",
  "base64-encoder-decoder": "encode decode",
  "url-encoder": "percent encode link",
  "url-decoder": "percent decode link",
  "html-minifier": "minify compress code",
  "css-minifier": "minify compress code",
  "javascript-minifier": "js minify compress code",
  "regex-tester": "regular expression pattern match",
  "markdown-to-html-converter": "md convert",
  "loan-emi-calculator": "home car interest installment kist",
  "age-calculator": "dob date of birth birthday umar",
  "percentage-calculator": "percent marks",
  "discount-calculator": "sale offer price percent off",
  "date-difference-calculator": "days between dates duration din",
  "random-number-generator": "lucky draw lottery picker dice",
  "password-generator": "strong secure random passcode",
  "password-strength-checker": "secure test",
  "ip-address-finder": "what is my ip location isp lookup",
  "dns-lookup-tool": "domain records mx nameserver",
  "ssl-checker": "https certificate expiry",
  "http-header-checker": "response headers status",
  "website-uptime-checker": "site down status server up",
  "bcrypt-generator": "password hash",
  "sha256-hash-generator": "sha 256 checksum",
  "md5-hash-generator": "checksum",
  "word-counter": "count words characters letters essay ginti",
  "text-case-converter": "uppercase lowercase capital letters title camel",
  "grammar-checker": "spelling correct english sentence fix",
  "paraphrasing-tool": "rephrase reword rewrite sentence",
  "article-rewriter": "rephrase reword rewrite paragraph content spinner",
  "plagiarism-checker": "copy duplicate compare text",
  "text-to-speech": "tts voice audio read aloud awaaz",
  "lorem-ipsum-generator": "dummy placeholder text",
  "seo-title-generator": "headline blog",
  "meta-tag-generator": "seo description og tags",
  "meta-tag-analyzer": "seo description check",
  "keyword-density-checker": "seo count",
  "xml-sitemap-generator": "seo google site map",
  "youtube-title-generator": "yt video headline",
  "youtube-tag-generator": "yt video tags keywords",
  "instagram-bio-generator": "ig insta profile about",
  "instagram-caption-generator": "ig insta post reel",
  "instagram-hashtag-generator": "ig insta tags reel",
  "hashtag-generator": "tags tiktok twitter linkedin",
  "username-generator": "user name id handle gaming nickname",
  "business-name-generator": "company brand startup shop dukan naam",
  "random-name-generator": "fake person naam",
  "fake-address-generator": "random dummy test",
  "fake-email-generator": "random temp dummy test mail"
};

/** Words that say nothing about which tool is meant. */
const stopWords = new Set(
  "a an the to of for in on my me i is and or with into from free online tool tools best app website how do can want need please ka ki ke ko se mai main me hai karna karne kare karo kaise wala chahiye".split(" ")
);

export function normalizeSearch(value: string) {
  return value
    .toLowerCase()
    .replace(/[^\p{L}\p{N}]+/gu, " ")
    .trim();
}

function queryWords(query: string) {
  const words = normalizeSearch(query).split(" ").filter(Boolean);
  const useful = words.filter((word) => !stopWords.has(word));
  return useful.length ? useful : words;
}

/** True when the words differ by one typo: a wrong, missing, extra or swapped letter. */
function isOneTypoApart(a: string, b: string) {
  if (Math.abs(a.length - b.length) > 1) return false;
  let start = 0;
  while (start < a.length && a[start] === b[start]) start += 1;
  const restA = a.slice(start);
  const restB = b.slice(start);
  return (
    restA.slice(1) === restB.slice(1) ||
    restA === restB.slice(1) ||
    restA.slice(1) === restB ||
    (restA[0] === restB[1] && restA[1] === restB[0] && restA.slice(2) === restB.slice(2))
  );
}

function wordScore(word: string, candidates: string[]) {
  let best = 0;
  for (const candidate of candidates) {
    if (candidate === word) return 1;
    if (word.length >= 2 && candidate.startsWith(word)) best = Math.max(best, 0.8);
    // "compressing" should still find "compress".
    else if (candidate.length >= 4 && word.startsWith(candidate)) best = Math.max(best, 0.7);
    else if (word.length >= 3 && candidate.includes(word)) best = Math.max(best, 0.5);
    else if (word.length >= 3 && candidate.length >= 4 && isOneTypoApart(word, candidate)) best = Math.max(best, 0.4);
  }
  return best;
}

/**
 * Best matches first. Tools that match every word win; when there are none, the tools that match
 * the most words are returned with `exact: false`.
 */
export function searchTools<T extends ToolSummary>(tools: T[], query: string): { results: T[]; exact: boolean } {
  const words = queryWords(query);
  if (!words.length) return { results: tools, exact: true };
  const phrase = words.join(" ");
  // In "image to pdf" the visitor wants a tool that produces a PDF.
  const target = / to (\S+)/.exec(normalizeSearch(query))?.[1];

  const scored = tools.map((tool, index) => {
    const name = queryWords(tool.name);
    const nameText = name.join(" ");
    const extra = normalizeSearch(`${aliases[tool.slug] || ""} ${tool.slug}`).split(" ");
    const about = normalizeSearch(`${tool.description} ${getAudienceCategory(tool)}`).split(" ");
    let matched = 0;
    let score = 0;
    for (const word of words) {
      const best = Math.max(wordScore(word, name) * 10, wordScore(word, extra) * 7, wordScore(word, about) * 3);
      if (best > 0) matched += 1;
      score += best;
    }
    if (target && tool.slug.includes(`-to-${target}`)) score += 8;
    // Word order matters: "jpg to png" is not "png to jpg".
    if (nameText.startsWith(phrase)) score += 12;
    else if (nameText.includes(phrase)) score += 8;
    return { tool, index, matched, score };
  });

  const most = Math.max(...scored.map((item) => item.matched));
  return {
    results: most
      ? scored
          .filter((item) => item.matched === most)
          .sort((a, b) => b.score - a.score || a.index - b.index)
          .map((item) => item.tool)
      : [],
    exact: most === words.length
  };
}
