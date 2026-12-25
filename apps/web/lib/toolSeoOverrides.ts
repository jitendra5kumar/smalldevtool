import type { ToolSeo } from "./toolContent/define";
import { developerContent } from "./toolContent/developer";
import { documentContent } from "./toolContent/documents";
import { everydayContent } from "./toolContent/everyday";
import { imageContent } from "./toolContent/images";
import { networkContent } from "./toolContent/network";
import { socialContent } from "./toolContent/social";
import { textContent } from "./toolContent/text";

/**
 * Hand-written, tool-specific SEO copy for the highest-demand tools.
 * Every statement below describes how the tool actually behaves today, including its limits.
 * The remaining tools are covered by the files in `toolContent/`.
 */
const popularToolContent: Record<string, ToolSeo> = {
  "pdf-compressor": {
    metaTitle: "Compress PDF Online Free - Reduce PDF File Size",
    metaDescription:
      "Compress PDF online for free and reduce PDF file size for email, forms and uploads. No sign-up, no watermark. Upload your PDF and download a smaller file.",
    primaryKeyword: "compress pdf",
    secondaryKeywords: ["reduce pdf size", "pdf compressor online", "compress pdf for email"],
    h1: "Compress PDF Online - Reduce PDF File Size for Free",
    intro:
      "Upload a PDF and get a smaller copy back in a few seconds. The tool lowers the resolution of embedded images and removes redundant data, which is usually enough to make a PDF fit an email attachment or an upload form.",
    howTo: {
      title: "How to compress a PDF in 3 steps",
      steps: [
        { title: "Upload your PDF", description: "Choose the PDF from your device or drag it into the upload box." },
        { title: "Start compression", description: "Click the run button. The file is optimised on the server, which normally takes a few seconds." },
        { title: "Download the smaller PDF", description: "Preview the result and download it. Compare the size with your original before you delete it." }
      ]
    },
    features: {
      title: "What the PDF compressor does",
      items: [
        { title: "Image downsampling", description: "Large embedded photos are scaled to a screen-friendly resolution, which is where most of the saving comes from." },
        { title: "Structure clean-up", description: "Duplicate resources and unused objects are removed when the PDF is rewritten." },
        { title: "Text stays selectable", description: "Text and links are kept, so the compressed file still works for searching and copying." }
      ]
    },
    useCases: {
      title: "When people compress PDFs",
      items: [
        { title: "Email attachments", description: "Mail providers limit attachment size. A scanned form or brochure often drops well below the limit after compression." },
        { title: "Government and college portals", description: "Application portals commonly cap uploads at a few hundred KB or a few MB. Compress first, then check the size before uploading." },
        { title: "Sharing on messaging apps", description: "Smaller PDFs send faster on slow mobile connections and use less data." }
      ]
    },
    faqs: [
      { question: "How much smaller will my PDF get?", answer: "It depends on the content. PDFs full of photos or scans can shrink a lot, while text-only PDFs or files that were already optimised may shrink very little. We cannot promise a specific size." },
      { question: "Will the quality drop?", answer: "Images are downsampled, so zooming in on photos may look softer. Text stays sharp because it is not converted to an image." },
      { question: "Is there a file size limit?", answer: "Files are sent to our server for processing, so the tool works best with PDFs up to roughly 3 MB. Larger files may be rejected with a size error." },
      { question: "Can I compress a password-protected PDF?", answer: "No. Remove the password in your PDF viewer first, then upload the file." },
      { question: "Are my files kept?", answer: "Files are sent over HTTPS, processed, and temporary copies are deleted automatically. Avoid uploading documents with highly sensitive data to any online tool." },
      { question: "How do I get a PDF under 200 KB?", answer: "Compress it first. If it is still too large, it is probably a scan: scan again in greyscale at a lower resolution, or upload only the pages that are needed." }
    ],
    limits: [
      "PDFs up to about 3.3 MB, because the file is processed on our server.",
      "One PDF per run.",
      "There is no quality setting. Images are reduced to a resolution that suits screens.",
      "If the compressed version would be larger, you get your original back."
    ],
    troubleshooting: [
      { problem: "The file is still over the limit", fix: "Remove pages you do not need with Split PDF, or scan again in black and white at 150 DPI." },
      { problem: "\"File too large\" message", fix: "Split the PDF into parts, compress each one and join them with Merge PDF." },
      { problem: "Photos look soft", fix: "The images were reduced for screen use. Keep the original for printing." }
    ],
    related: ["split-pdf", "merge-pdf", "pdf-to-word-converter", "compress-image-to-kb"]
  },

  "pdf-to-word-converter": {
    metaTitle: "PDF to Word Converter - Convert PDF to DOCX Free",
    metaDescription:
      "Convert PDF to Word (DOCX) online for free. Upload a text-based PDF and download an editable Word file in seconds. No sign-up and no watermark required.",
    primaryKeyword: "pdf to word",
    secondaryKeywords: ["pdf to docx", "convert pdf to word online free", "pdf to word converter"],
    h1: "PDF to Word Converter - Turn a PDF into an Editable DOCX",
    intro:
      "Need to edit a PDF? Upload it and download a Word (.docx) file you can open in Microsoft Word, Google Docs or LibreOffice. The conversion works best on PDFs that were created from a document, where the text is real text.",
    howTo: {
      title: "How to convert PDF to Word",
      steps: [
        { title: "Upload the PDF", description: "Select a text-based PDF from your device." },
        { title: "Convert", description: "Click the run button. The file is converted to DOCX on our server." },
        { title: "Download and edit", description: "Download the .docx, open it in your word processor and review the layout before sharing." }
      ]
    },
    features: {
      title: "What to expect from the conversion",
      items: [
        { title: "Editable text", description: "Paragraphs, headings and lists are rebuilt as editable Word content." },
        { title: "Layout is approximated", description: "Simple documents convert cleanly. Complex layouts with many columns, tables or overlapping elements may need manual tidying." },
        { title: "DOCX output", description: "The result is a standard .docx file that opens in all major word processors." }
      ]
    },
    useCases: {
      title: "Common reasons to convert PDF to Word",
      items: [
        { title: "Updating old documents", description: "Edit a resume, report or contract when you no longer have the original Word file." },
        { title: "Reusing content", description: "Copy sections from a PDF into a new document without retyping." },
        { title: "Student and office work", description: "Annotate, reformat or translate a PDF handout in your own editor." }
      ]
    },
    faqs: [
      { question: "Will the Word file look exactly like the PDF?", answer: "Not always. Simple text documents convert well, but fonts, tables and multi-column layouts can shift. Expect to review and adjust the result." },
      { question: "Does it work on scanned PDFs?", answer: "No. A scanned PDF is just a picture of a page, and this tool does not perform OCR (text recognition). Use an OCR tool first, or start from a text-based PDF." },
      { question: "How large can the PDF be?", answer: "The file is processed on our server, so PDFs up to roughly 3 MB work best. Bigger files may be rejected." },
      { question: "Can I open the result in Google Docs?", answer: "Yes. Upload the .docx file to Google Drive and open it with Google Docs." },
      { question: "How do I convert only a few pages?", answer: "Extract them with Split PDF first. A shorter file also converts faster." }
    ],
    limits: [
      "PDFs up to about 3.3 MB.",
      "No text recognition for scans.",
      "Tables and columns may need manual repair.",
      "Password-protected PDFs must be unlocked first."
    ],
    troubleshooting: [
      { problem: "The Word file contains only pictures", fix: "The PDF is a scan. Run it through software with OCR first." },
      { problem: "Text is broken into many boxes", fix: "Copy the text and paste it into a new document with \"Keep text only\"." },
      { problem: "Fonts look different", fix: "The original font is not installed on your computer. Install it or choose a similar one." }
    ],
    related: ["word-to-pdf-converter", "online-pdf-editor", "split-pdf", "pdf-to-jpg-converter"]
  },

  "merge-pdf": {
    metaTitle: "Merge PDF Online Free - Combine PDF Files into One",
    metaDescription:
      "Merge PDF files online for free. Combine two or three PDFs into a single document in the order you upload them. No sign-up, no watermark, instant download.",
    primaryKeyword: "merge pdf",
    secondaryKeywords: ["combine pdf", "join pdf files", "merge pdf files online"],
    h1: "Merge PDF - Combine PDF Files into One Document",
    intro:
      "Join two or three PDF files into one. Upload them in the order you want the pages to appear, run the tool and download a single PDF. It is a quick way to bundle documents for an application, invoice pack or report.",
    howTo: {
      title: "How to merge PDF files",
      steps: [
        { title: "Upload your PDFs", description: "Add PDF 1 and PDF 2. A third file is optional. The upload order is the page order." },
        { title: "Merge", description: "Click the run button and the files are combined into one document." },
        { title: "Download", description: "Preview the merged PDF, then download it." }
      ]
    },
    features: {
      title: "Why use this PDF merger",
      items: [
        { title: "Keeps page order", description: "Pages from the first file come first, followed by the second and third." },
        { title: "Up to three files at once", description: "Ideal for combining a cover page, a main document and an attachment." }
      ]
    },
    useCases: {
      title: "Typical ways to use a PDF merger",
      items: [
        { title: "Application packs", description: "Combine an ID proof, certificate and form into one upload for a portal that accepts a single file." },
        { title: "Invoices and receipts", description: "Bundle several bills into one file for accounting or reimbursement." },
        { title: "Study material", description: "Join lecture notes and handouts so they are easier to carry and print." }
      ]
    },
    faqs: [
      { question: "How many PDFs can I merge?", answer: "You can merge two or three PDF files per run. To combine more, merge in rounds - for example, merge three files, then merge the result with the next ones." },
      { question: "Can I change the page order?", answer: "The order follows the upload slots: PDF 1, then PDF 2, then PDF 3. Re-upload the files in the order you want." },
      { question: "What if a file is encrypted or damaged?", answer: "Password-protected or corrupted PDFs may be skipped or fail. Remove the password first and try again." },
      { question: "Can I merge large PDF files?", answer: "Small files are merged on our server. When the combined upload is larger than about 2.4 MB, the merge runs in your browser instead, so bigger PDFs usually still work, though very large files can be slow on older devices." },
      { question: "Can I merge only some pages of a PDF?", answer: "Yes. Extract the pages you want with Split PDF, then merge the smaller files." },
      { question: "Can I add a photo to a PDF?", answer: "Convert the photo with JPG to PDF, then merge both files." }
    ],
    example: { input: "PDF 1: cover-letter.pdf (1 page)\nPDF 2: cv.pdf (2 pages)\nPDF 3: certificates.pdf (4 pages)", output: "One PDF with 7 pages, in that order" },
    limits: [
      "Two or three PDFs per run.",
      "Each file can be up to 50 MB.",
      "Pages keep their own size, so A4 and Letter pages can be mixed.",
      "Bookmarks may not carry over."
    ],
    troubleshooting: [
      { problem: "The pages are in the wrong order", fix: "Start over and choose the files again: PDF 1 comes first." },
      { problem: "A file seems to be missing", fix: "It may be encrypted or damaged. Open it, print it to a new PDF and use that copy." },
      { problem: "The merged file is too large", fix: "Run it through the PDF compressor, or compress the scans before you merge." }
    ],
    related: ["split-pdf", "pdf-compressor", "jpg-to-pdf-converter", "word-to-pdf-converter"]
  },

  "image-background-remover": {
    metaTitle: "Remove Background from Image Free - Transparent PNG",
    metaDescription:
      "Remove the background from an image online for free and download a transparent PNG. AI cutout for product photos, portraits and logos. No sign-up needed.",
    primaryKeyword: "remove background from image",
    secondaryKeywords: ["background remover", "transparent background maker", "remove bg online"],
    h1: "Remove Background from Image - Free Transparent PNG Maker",
    intro:
      "Upload a photo and get a cut-out with a transparent background. The tool uses an AI segmentation model to separate the subject from the backdrop, which suits product photos, portraits and simple graphics.",
    howTo: {
      title: "How to remove an image background",
      steps: [
        { title: "Upload an image", description: "Choose a JPG, PNG or WebP photo. A clear subject with good contrast gives the best cut-out." },
        { title: "Run the tool", description: "The AI model processes the image. The first request after a quiet period can take longer while the model warms up." },
        { title: "Download the PNG", description: "Check the edges in the preview, then download the transparent PNG." }
      ]
    },
    features: {
      title: "What you get",
      items: [
        { title: "Transparent PNG output", description: "The background is removed and the subject keeps a clean alpha channel." },
        { title: "AI cut-out", description: "Handles people, products and animals better than simple colour-based removal." },
        { title: "Large images are resized", description: "Photos are scaled down to a maximum of about 1600 px on the longest side before processing to keep results fast." }
      ]
    },
    useCases: {
      title: "Where a transparent background helps",
      items: [
        { title: "Online store listings", description: "Clean white or branded backgrounds for product photos on marketplaces." },
        { title: "Profile pictures and thumbnails", description: "Place yourself on a colour or gradient background." },
        { title: "Design mock-ups", description: "Drop a cut-out into presentations, posters and social graphics." }
      ]
    },
    faqs: [
      { question: "Why are some edges rough?", answer: "Hair, fur, glass and low-contrast edges are hard for any automatic tool. Use a sharper photo with a background that differs from the subject." },
      { question: "What is the maximum resolution?", answer: "Images are downscaled to about 1600 px on the longest side before processing, so the output is web-quality rather than print-quality." },
      { question: "Why was my first try slow?", answer: "The AI model can take longer to start after a period of no traffic. Later runs are faster." },
      { question: "Are my photos stored?", answer: "Images are processed over HTTPS and temporary files are deleted automatically. Avoid uploading private images to any online service." },
      { question: "Can I add a new background here?", answer: "Not in this tool. Place the transparent PNG over any picture or colour in Canva, PowerPoint or an image editor." },
      { question: "Can I use the result for a passport photo?", answer: "Check the rules first. Some authorities reject photos that were edited digitally, so a plain wall and a new photo are safer." }
    ],
    limits: [
      "One image per run.",
      "The result is about 1600 px on the longest side at most.",
      "The cut-out is automatic. There is no brush to correct edges.",
      "Glass, smoke and thin hair are often incomplete."
    ],
    troubleshooting: [
      { problem: "Part of the subject is missing", fix: "The background is too similar in colour. Use a photo with more contrast, or crop closer to the subject first." },
      { problem: "The background is white, not transparent", fix: "The preview is shown on white. Place the PNG on a coloured background to check. JPG copies always lose transparency." },
      { problem: "It takes very long or fails", fix: "The model may be starting. Wait a minute and try again, with a smaller image if needed." }
    ],
    related: ["image-cropper", "photo-signature-resizer", "png-to-jpg-converter", "image-compressor"]
  },

  "qr-code-generator": {
    metaTitle: "QR Code Generator - Create a Free QR Code Online",
    metaDescription:
      "Create a QR code for any URL or text in seconds. Free PNG download at 1024 px, no expiry and no scan limit. Works for Wi-Fi, email and more.",
    primaryKeyword: "qr code generator",
    secondaryKeywords: ["create qr code", "free qr code maker", "url to qr code"],
    h1: "QR Code Generator - Make a Free QR Code for Any Link or Text",
    intro:
      "Type or paste a URL or any short text and get a scannable QR code image straight away. The code contains your text directly, so it does not depend on our site to keep working.",
    howTo: {
      title: "How to create a QR code",
      steps: [
        { title: "Enter your text or URL", description: "Paste a web link, phone number, email or any short text." },
        { title: "Generate", description: "Click the run button to create the QR code image." },
        { title: "Download and test", description: "Download the image, then scan it with your phone camera before printing." }
      ]
    },
    features: {
      title: "Why this QR code maker",
      items: [
        { title: "Static QR codes", description: "The data is encoded in the image itself, so the code does not expire and there are no scan limits." },
        { title: "Instant PNG", description: "Download the image and use it on flyers, menus, cards or slides." },
        { title: "Any short text", description: "Links, plain text, email or phone details all work." }
      ]
    },
    useCases: {
      title: "Popular uses",
      items: [
        { title: "Menus and flyers", description: "Link customers to a menu page, Google review or booking form." },
        { title: "Business cards", description: "Point to your portfolio or contact page." },
        { title: "Events", description: "Share a schedule, map or registration link on a poster." }
      ]
    },
    faqs: [
      { question: "Does the QR code expire?", answer: "No. It is a static code that stores your text directly, so it keeps working as long as the destination exists." },
      { question: "Can I track scans?", answer: "No. Static codes cannot report scans. Use a link with your own analytics parameters if you need tracking." },
      { question: "What is the best size to print?", answer: "Print at least 2 x 2 cm and leave a blank margin around the code. Always test-scan the printed result." },
      { question: "Can I customise colours or add a logo?", answer: "Not in this version. The tool produces a standard black-on-white code, which scans most reliably." },
      { question: "How do I make a Wi-Fi QR code?", answer: "Enter WIFI:T:WPA;S:NetworkName;P:Password;; with your own name and password. Do not display it where strangers can scan it." },
      { question: "Can a QR code open an email or a call?", answer: "Yes. Use mailto:name@example.com for email or tel:+15551234567 for a phone call." }
    ],
    example: { input: "WIFI:T:WPA;S:MyNetwork;P:MyPassword;;", output: "A QR code that offers to join the Wi-Fi network when it is scanned" },
    limits: [
      "PNG image of 1024 x 1024 px, black on white.",
      "No logo, colours or SVG.",
      "Shorter text gives a simpler code that scans more easily.",
      "The content cannot be changed later. A new link needs a new code."
    ],
    troubleshooting: [
      { problem: "The phone does not open the link", fix: "Include https:// at the start. Without it, some phones show plain text." },
      { problem: "The printed code does not scan", fix: "Print it larger, keep the white border and avoid glossy or curved surfaces." },
      { problem: "The code looks very dense", fix: "The text is long. Use a shorter link." }
    ],
    related: ["url-encoder", "image-resizer", "favicon-generator", "business-name-generator"]
  },

  "json-formatter": {
    metaTitle: "JSON Formatter & Validator - Beautify JSON Online",
    metaDescription:
      "Format, beautify and validate JSON online for free. Paste raw JSON to get clean, indented output and clear error messages for invalid syntax. No sign-up.",
    primaryKeyword: "json formatter",
    secondaryKeywords: ["json validator", "json beautifier", "pretty print json"],
    h1: "JSON Formatter and Validator - Beautify JSON Online",
    intro:
      "Paste minified or messy JSON and get a readable, indented version. If the JSON is invalid, the tool tells you so instead of returning broken output, which makes it a handy quick validator.",
    howTo: {
      title: "How to format JSON",
      steps: [
        { title: "Paste your JSON", description: "Copy the raw JSON from an API response, log file or config." },
        { title: "Format", description: "Click the run button to validate and pretty-print it." },
        { title: "Copy the result", description: "Copy the formatted JSON back into your editor or ticket." }
      ]
    },
    features: {
      title: "What the tool checks",
      items: [
        { title: "Syntax validation", description: "Missing commas, unquoted keys and trailing commas are reported as errors." },
        { title: "Pretty printing", description: "Nested objects and arrays are indented so structure is easy to scan." },
        { title: "Copy-friendly output", description: "Use the copy button to move the result straight into your code." }
      ]
    },
    useCases: {
      title: "When developers use a JSON formatter",
      items: [
        { title: "Debugging API responses", description: "Make a single-line response readable so you can find the field you need." },
        { title: "Checking config files", description: "Validate package, deployment or settings files before committing them." },
        { title: "Sharing examples", description: "Tidy a payload before pasting it into documentation or a bug report." }
      ]
    },
    faqs: [
      { question: "Is my JSON sent to a server?", answer: "No. It is checked and formatted in your browser, so you can also use it for internal payloads." },
      { question: "Why do I get an error?", answer: "The most common causes are trailing commas, single quotes instead of double quotes and unquoted keys. JSON is stricter than JavaScript object syntax." },
      { question: "Can it minify JSON?", answer: "No, it only formats and validates. In a browser console, JSON.stringify(JSON.parse(text)) gives the compact form." },
      { question: "How large can the JSON be?", answer: "There is no fixed limit, but files of many MB can make the page slow. Use an editor or jq for those." },
      { question: "Does formatting change my data?", answer: "The structure and values stay the same, apart from the two limits above: very large numbers and repeated keys." },
      { question: "How do I turn JSON into a table?", answer: "Use the JSON to CSV converter for an array of records, then open the file in a spreadsheet." }
    ],
    example: { input: "{\"id\":7,\"tags\":[\"a\",\"b\"]}", output: "{\n  \"id\": 7,\n  \"tags\": [\n    \"a\",\n    \"b\"\n  ]\n}" },
    limits: [
      "Strict JSON only: no comments, trailing commas or single quotes.",
      "Indentation is always two spaces.",
      "Whole numbers above 9,007,199,254,740,991 can lose precision, as in JavaScript.",
      "If a key appears twice in an object, only the last one is kept."
    ],
    troubleshooting: [
      { problem: "\"Unexpected token\" error", fix: "Look just before the position in the message. The usual causes are a missing comma, a trailing comma or a single quote." },
      { problem: "\"Unexpected end\" error", fix: "The text was cut off, or a closing } or ] is missing." },
      { problem: "The error is at the first character", fix: "You may have copied HTML from an error page, or a hidden character. Check that the text starts with { or [." }
    ],
    related: ["json-to-csv-converter", "base64-encoder-decoder", "regex-tester", "url-decoder"]
  },

  "password-generator": {
    metaTitle: "Strong Password Generator - Create Secure Passwords",
    metaDescription:
      "Generate strong, random passwords online for free. Choose the length and copy a secure password instantly. Created in your browser and never stored by us.",
    primaryKeyword: "password generator",
    secondaryKeywords: ["strong password generator", "random password generator", "secure password"],
    h1: "Strong Password Generator - Create Random Secure Passwords",
    intro:
      "Pick a length and generate a random password you can paste into a password manager. The password is created in your own browser, so it is not sent to our server or stored anywhere.",
    howTo: {
      title: "How to generate a strong password",
      steps: [
        { title: "Choose a length", description: "Longer is stronger. Use at least 14 characters for important accounts." },
        { title: "Generate", description: "A new random password appears instantly. Generate again for a different one." },
        { title: "Copy and save it", description: "Copy the password into a password manager rather than a note or a browser autofill you do not trust." }
      ]
    },
    features: {
      title: "Why use a generated password",
      items: [
        { title: "Random, not guessable", description: "Passwords made of random characters resist dictionary and pattern guessing." },
        { title: "Created in your browser", description: "Generation happens on your device, with no network request for the password itself." },
        { title: "Adjustable length", description: "Match the length rules of any website or app." }
      ]
    },
    useCases: {
      title: "Where to use it",
      items: [
        { title: "New accounts", description: "Start every new signup with a unique password instead of reusing an old one." },
        { title: "Replacing weak passwords", description: "Swap out short or reused passwords after a breach notice." },
        { title: "Wi-Fi and device passcodes", description: "Create a long random key for routers and shared devices." }
      ]
    },
    faqs: [
      { question: "Is the password stored or sent to your server?", answer: "No. It is generated locally in your browser and is not saved by this site." },
      { question: "What length should I choose for a new password?", answer: "Aim for 14 characters or more. Length matters more than adding one extra symbol." },
      { question: "Should I reuse a generated password?", answer: "No. Use a different password for every account and keep them in a reputable password manager." },
      { question: "Can I remember it?", answer: "Random passwords are hard to memorise by design. Store it in a password manager and protect that with a strong master password." },
      { question: "How random are these passwords?", answer: "They use the Web Crypto generator in your browser, which is made for security, and not the ordinary random function." },
      { question: "What is a good length for Wi-Fi?", answer: "WPA2 accepts 8 to 63 characters. 16 to 20 random ones are a good choice that guests can still type." }
    ],
    limits: [
      "4 to 64 characters.",
      "At least one type of character must be selected.",
      "It does not save passwords. Copy yours before you leave the page.",
      "It creates random characters, not word-based passphrases."
    ],
    troubleshooting: [
      { problem: "A website refuses the password", fix: "It may not accept some symbols. Turn symbols off and add a few characters in length." },
      { problem: "The password is hard to type on a TV or console", fix: "Use only lowercase letters and numbers, with 20 characters or more." },
      { problem: "I closed the page and lost the password", fix: "It cannot be recovered, because it was never stored. Reset it on the website." }
    ],
    related: ["password-strength-checker", "bcrypt-generator", "sha256-hash-generator", "username-generator"]
  },

  "word-counter": {
    metaTitle: "Word Counter - Count Words, Characters & Reading Time",
    metaDescription:
      "Free online word counter. Paste text to count words, characters, sentences and estimated reading time instantly. Useful for essays, posts and SEO meta text.",
    primaryKeyword: "word counter",
    secondaryKeywords: ["character counter", "word count tool", "reading time calculator"],
    h1: "Word Counter - Count Words, Characters and Reading Time",
    intro:
      "Paste or type your text to see the word count, character count, sentence count and an estimated reading time. It is useful whenever a limit applies, such as an essay length, a social post or a meta description.",
    howTo: {
      title: "How to count words in your text",
      steps: [
        { title: "Paste your text", description: "Type directly or paste from a document or webpage." },
        { title: "Run the counter", description: "Click the run button to calculate the totals." },
        { title: "Check the numbers", description: "Review words, characters, sentences and reading time, then edit and recount if needed." }
      ]
    },
    features: {
      title: "What it measures",
      items: [
        { title: "Words and characters", description: "See the totals you need for assignments and character-limited fields." },
        { title: "Sentences", description: "Get a sense of how long your sentences run." },
        { title: "Reading time", description: "An estimate of how long a typical reader needs for the text." }
      ]
    },
    useCases: {
      title: "When a word counter helps",
      items: [
        { title: "Essays and assignments", description: "Stay within a minimum or maximum word limit." },
        { title: "SEO and social copy", description: "Keep titles, descriptions and posts inside platform limits." },
        { title: "Blogging", description: "Estimate reading time before you publish." }
      ]
    },
    faqs: [
      { question: "How are words counted?", answer: "Words are groups of characters separated by spaces or line breaks. Different tools can differ slightly on hyphenated words and symbols." },
      { question: "Are spaces included in the character count?", answer: "You get both: total characters and characters without spaces." },
      { question: "How is reading time calculated?", answer: "The word count is divided by 200 words per minute and rounded up to a full minute, so treat it as an estimate." },
      { question: "Is my text saved?", answer: "Your text is sent to our server only to compute the result and is not published. Avoid pasting confidential material." },
      { question: "How many words fit on one page?", answer: "About 500 single-spaced or 250 double-spaced, in a 12-point font with normal margins." },
      { question: "How long does it take to read 1,000 words aloud?", answer: "About 7 to 8 minutes at a normal speaking pace of 130 to 150 words a minute." }
    ],
    example: { input: "The quick brown fox jumps over the lazy dog. It barks!", output: "Words: 11\nCharacters: 54\nCharacters (No Spaces): 44\nSentences: 2\nParagraphs: 1\nEstimated Read Time: 1 min" },
    limits: [
      "Text only. Copy it out of Word or PDF files first.",
      "Languages written without spaces, such as Chinese or Japanese, are not counted correctly by word.",
      "Abbreviations such as \"e.g.\" can add extra sentences.",
      "The count updates when you run the tool, not while you type."
    ],
    troubleshooting: [
      { problem: "The count differs from Microsoft Word", fix: "Word may include footnotes and text boxes. It also depends on how dashes between words are treated." },
      { problem: "Too many sentences", fix: "Dots in abbreviations and web addresses count as sentence ends." },
      { problem: "Only one paragraph is found", fix: "Paragraphs need an empty line between them." }
    ],
    related: ["keyword-density-checker", "text-case-converter", "grammar-checker", "lorem-ipsum-generator"]
  },

  "loan-emi-calculator": {
    metaTitle: "EMI Calculator - Loan EMI for Home, Car & Personal Loan",
    metaDescription:
      "Calculate your monthly loan EMI online. Enter loan amount, annual interest rate and tenure in months or years to see the EMI for home, car or personal loans.",
    primaryKeyword: "emi calculator",
    secondaryKeywords: ["loan emi calculator", "home loan emi calculator", "car loan emi calculator"],
    h1: "EMI Calculator - Monthly Loan EMI for Home, Car and Personal Loans",
    intro:
      "Enter the loan amount, the yearly interest rate and the tenure to see your monthly instalment. It uses the standard reducing-balance EMI formula that banks use, so you can compare offers before you apply.",
    howTo: {
      title: "How to calculate your EMI",
      steps: [
        { title: "Enter the loan amount", description: "Use the principal you plan to borrow." },
        { title: "Add the interest rate and tenure", description: "Type the annual rate in percent, then the tenure and pick months or years." },
        { title: "Read your EMI", description: "The monthly instalment is shown. Try different tenures to see how the EMI changes." }
      ]
    },
    features: {
      title: "What the calculator uses",
      items: [
        { title: "Standard EMI formula", description: "EMI = P x r x (1+r)^n / ((1+r)^n - 1), where r is the monthly rate and n the number of months." },
        { title: "Months or years", description: "Enter the tenure in whichever unit your lender quotes." },
        { title: "Quick comparisons", description: "Change the rate or tenure to compare offers side by side." }
      ]
    },
    useCases: {
      title: "Loans you can estimate",
      items: [
        { title: "Home loans", description: "Check whether a longer tenure brings the EMI within your monthly budget." },
        { title: "Car and bike loans", description: "Compare dealer finance with a bank offer." },
        { title: "Personal and education loans", description: "Plan repayments before you commit." }
      ]
    },
    faqs: [
      { question: "What does EMI stand for?", answer: "EMI means equated monthly instalment - the fixed amount you pay each month, covering both interest and principal." },
      { question: "Does it include processing fees or insurance?", answer: "No. The result is the EMI for principal and interest only. Fees, taxes and insurance are extra and vary by lender." },
      { question: "Is the result exact?", answer: "It is an estimate. Banks may round differently or apply the rate from a specific date, so your official figure can differ slightly." },
      { question: "Does it work for floating rates?", answer: "It assumes a constant rate. If your rate changes, recalculate with the new rate and remaining tenure." },
      { question: "How can I lower my EMI?", answer: "Borrow less, choose a longer term or negotiate the rate. A longer term lowers the EMI but raises the total interest." },
      { question: "What is the difference between a flat and a reducing rate?", answer: "A flat rate charges interest on the full loan all the time. A reducing rate charges it only on what you still owe, so the same percentage costs much less." }
    ],
    example: { input: "Loan amount 500000, interest 9% a year, tenure 5 years", output: "Monthly EMI: 10379.18\nTenure Considered: 60 months\nTotal Interest: 122750.66\nTotal Payment: 622750.66" },
    limits: [
      "Fixed rate for the whole term.",
      "Fees, insurance and taxes are not included.",
      "No month-by-month repayment schedule.",
      "Early repayments are not considered."
    ],
    troubleshooting: [
      { problem: "The EMI is far too high", fix: "Check the tenure unit. 5 with \"months\" is very different from 5 with \"years\"." },
      { problem: "My bank's EMI is different", fix: "The bank may add fees or insurance to the loan, or use a flat rate. Ask for the reducing-balance rate." },
      { problem: "My number is not accepted", fix: "Enter 500000 without commas or a currency sign." }
    ],
    related: ["percentage-calculator", "discount-calculator", "date-difference-calculator", "age-calculator"]
  },

  "age-calculator": {
    metaTitle: "Age Calculator - Exact Age in Years, Months & Days",
    metaDescription:
      "Calculate your exact age in years, months and days from date of birth. Optionally pick an As Of date to find age on any day. Free and instant online calculator.",
    primaryKeyword: "age calculator",
    secondaryKeywords: ["calculate age from date of birth", "date of birth calculator", "age on a date"],
    h1: "Age Calculator - Find Your Exact Age from Date of Birth",
    intro:
      "Enter a date of birth to see an exact age in years, months and days. Add an optional As Of date to work out how old someone was, or will be, on a specific day.",
    howTo: {
      title: "How to calculate age",
      steps: [
        { title: "Pick the date of birth", description: "Use the date picker or type the date." },
        { title: "Optionally set an As Of date", description: "Leave it empty to use today, or choose another date such as a form deadline." },
        { title: "Get the result", description: "Read the age in years, months and days." }
      ]
    },
    features: {
      title: "Why use it",
      items: [
        { title: "Exact breakdown", description: "Not just years - you also get the remaining months and days." },
        { title: "Age on any date", description: "Check eligibility on a cut-off date for exams, jobs or admissions." }
      ]
    },
    useCases: {
      title: "Common uses",
      items: [
        { title: "Exam and job eligibility", description: "Confirm age on the notification's cut-off date." },
        { title: "School admissions", description: "Check minimum age requirements for a class." },
        { title: "Milestones", description: "Work out how old a child, pet or relationship is in months and days." }
      ]
    },
    faqs: [
      { question: "How is age calculated?", answer: "Full years are counted from the date of birth to the As Of date, then the remaining months and days." },
      { question: "Why might my result differ by a day from another calculator?", answer: "Tools can count month ends and leap years slightly differently. For official forms, follow the counting rule given by the organisation." },
      { question: "Can I calculate a future age?", answer: "Yes. Set the As Of date in the future to see how old someone will be on that day." },
      { question: "Is my date of birth stored?", answer: "It is used only to compute the result and is not displayed publicly." },
      { question: "How do I check my age for an exam cut-off date?", answer: "Enter your date of birth and the cut-off date from the official notice as the As Of date. Compare the years, months and days with the limit." },
      { question: "How old is someone born on 29 February?", answer: "The age is counted by full years as usual. In years without a 29 February, the law of each country decides whether the birthday is 28 February or 1 March." }
    ],
    example: { input: "Date of birth: 15 August 2001\nAs of: 1 January 2026", output: "Age: 24 years, 4 months, 17 days\nTotal Months: 292\nTotal Days: 8905" },
    limits: [
      "Uses the Gregorian calendar.",
      "Hours and minutes are not included.",
      "Without an As Of date, today's date in UTC is used, which can differ from your local date for a few hours."
    ],
    troubleshooting: [
      { problem: "\"Date of birth cannot be in the future\"", fix: "The As Of date is earlier than the date of birth. Check that the two were not swapped." },
      { problem: "The date picker starts at the current year", fix: "Click the year in the picker, or type the date." },
      { problem: "The result is one day off", fix: "Set the As Of date yourself instead of leaving it empty." }
    ],
    related: ["date-difference-calculator", "percentage-calculator", "loan-emi-calculator", "photo-signature-resizer"]
  },

  "text-case-converter": {
    metaTitle: "Text Case Converter - Upper, Lower, Title & Camel Case",
    metaDescription:
      "Convert text to uppercase, lowercase, title case, sentence case, camelCase or PascalCase online. Paste your text, choose a mode and copy the result instantly.",
    primaryKeyword: "text case converter",
    secondaryKeywords: ["uppercase to lowercase", "title case converter", "camel case converter"],
    h1: "Text Case Converter - Change Text to Upper, Lower, Title, Camel and More",
    intro:
      "Paste your text, choose a conversion mode and get the result straight away. It saves retyping when you receive text in the wrong case or need identifiers in camelCase or PascalCase for code.",
    howTo: {
      title: "How to change text case",
      steps: [
        { title: "Paste your text", description: "Add the text you want to convert." },
        { title: "Choose a mode", description: "Pick title, upper, lower, sentence, camel or pascal case." },
        { title: "Convert and copy", description: "Run the tool and copy the converted text." }
      ]
    },
    features: {
      title: "Supported modes",
      items: [
        { title: "UPPERCASE and lowercase", description: "Fix text typed with caps lock on, or normalise it for comparison." },
        { title: "Title Case and Sentence case", description: "Prepare headings and normal paragraphs." },
        { title: "camelCase and PascalCase", description: "Turn phrases into variable or class names." }
      ]
    },
    useCases: {
      title: "When you need it",
      items: [
        { title: "Writing and editing", description: "Clean up headlines and copied text." },
        { title: "Coding", description: "Convert labels into identifiers that follow your style guide." },
        { title: "Data clean-up", description: "Normalise names or titles before importing them into a spreadsheet." }
      ]
    },
    faqs: [
      { question: "Does title case follow a style guide?", answer: "It capitalises words simply. Style guides such as AP or Chicago keep small words like 'of' lower case, so check headings you plan to publish." },
      { question: "What is the difference between camelCase and PascalCase?", answer: "camelCase starts with a lower-case letter (myVariableName). PascalCase starts with an upper-case letter (MyClassName)." },
      { question: "Does it keep line breaks?", answer: "Line breaks are generally preserved, though identifier modes like camelCase join words together." },
      { question: "What happens to the text I convert?", answer: "It is processed only to return the converted result." },
      { question: "How do I change capital letters to small letters?", answer: "Paste the text and choose \"lower\". Choose \"sentence\" if the first letter should stay a capital." },
      { question: "Can I do this in Word or Excel?", answer: "Yes. In Word, select the text and press Shift+F3. In Excel, use =UPPER(A1), =LOWER(A1) or =PROPER(A1)." }
    ],
    example: { input: "Text: first name of USER", output: "Title: First Name Of User\nSentence: First name of user\nCamel: firstNameOfUser\nPascal: FirstNameOfUser" },
    limits: [
      "Title case capitalises every word, including \"of\" and \"the\".",
      "Sentence case works line by line and lowercases names and abbreviations.",
      "Camel and Pascal case keep only a-z and 0-9 and join all lines.",
      "No snake_case or kebab-case."
    ],
    troubleshooting: [
      { problem: "NASA became Nasa", fix: "Abbreviations are treated as normal words. Correct them after converting." },
      { problem: "Only the first sentence has a capital", fix: "Put each sentence on its own line before you use sentence case." },
      { problem: "Letters are missing in camelCase", fix: "Accented letters are removed in code styles. Replace é with e first." }
    ],
    related: ["word-counter", "grammar-checker", "regex-tester", "keyword-density-checker"],
    closing: {
      title: "Tips for cleaner text",
      paragraphs: [
        "Convert the case once, then read the result before you publish it. Automatic conversion cannot know about brand names, acronyms or product names that need a specific style, such as iPhone or NASA.",
        "For code, decide on one naming convention per project and convert every new identifier with the same mode so your files stay consistent."
      ]
    }
  },

  "jpg-to-png-converter": {
    metaTitle: "JPG to PNG Converter - Convert JPG to PNG Free Online",
    metaDescription:
      "Convert JPG to PNG online for free. Upload a JPG or JPEG image and download a PNG file in seconds. No sign-up, no watermark, large images supported.",
    primaryKeyword: "jpg to png",
    secondaryKeywords: ["convert jpg to png", "jpeg to png", "jpg to png online free"],
    h1: "JPG to PNG Converter - Convert JPEG Images to PNG",
    intro:
      "Upload a JPG or JPEG image and download it as a PNG. The conversion is lossless from the JPG you provide, so it does not reduce quality further, though a PNG file is usually larger than the JPG.",
    howTo: {
      title: "How to convert JPG to PNG",
      steps: [
        { title: "Upload the JPG", description: "Select a JPG or JPEG image from your device." },
        { title: "Convert", description: "Click the run button to create the PNG." },
        { title: "Download", description: "Preview and download the PNG file." }
      ]
    },
    features: {
      title: "Good to know",
      items: [
        { title: "No extra quality loss", description: "PNG is lossless, so converting does not add compression artefacts. PNGs that would be larger than 3 MB are reduced to 256 colours or fewer on the server." },
        { title: "Larger file", description: "PNG files are typically bigger than JPGs of the same image." },
        { title: "No transparency added", description: "JPG has no transparent areas, so the PNG will look the same as your JPG." }
      ]
    },
    useCases: {
      title: "Why convert JPG to PNG",
      items: [
        { title: "Editing workflows", description: "Avoid re-compressing the image every time you save it." },
        { title: "Design software", description: "Some tools or templates expect PNG files." },
        { title: "Screenshots and graphics", description: "Keep sharp text and edges when you edit further." }
      ]
    },
    faqs: [
      { question: "Will the PNG have a transparent background?", answer: "No. A JPG does not contain transparency, so converting it does not create any. To make a background transparent, use our background remover." },
      { question: "Why is the PNG bigger than my JPG?", answer: "PNG stores image data without lossy compression, which usually makes files larger for photos." },
      { question: "Can I convert several images at once?", answer: "This tool converts one image at a time." },
      { question: "How large can the JPG be?", answer: "Images up to about 3 MB are converted on our server. Larger images are converted directly in your browser, so typical phone photos work fine." },
      { question: "Is PNG better than JPG?", answer: "For screenshots, logos and drawings, yes. For photos, JPG looks almost the same and is much smaller." }
    ],
    limits: [
      "One JPG per run, up to 50 MB.",
      "Quality does not improve.",
      "Very large results are reduced in colours on the server.",
      "Location and camera data are removed."
    ],
    troubleshooting: [
      { problem: "The PNG is several times larger", fix: "That is normal for photos. Keep the JPG unless you really need a PNG." },
      { problem: "The white background is still there", fix: "Converting does not make it transparent. Use the background remover." },
      { problem: "The image looks blocky", fix: "The marks were already in the JPG. Start from a better original." }
    ],
    related: ["png-to-jpg-converter", "webp-to-jpg-converter", "image-background-remover", "image-resizer"],
    closing: {
      title: "JPG or PNG - which should you keep?",
      paragraphs: [
        "Use JPG for photographs that will be viewed as they are, because the files are small. Use PNG when you plan to edit the image repeatedly, need sharp text or line art, or want to add transparency later.",
        "Converting to PNG does not improve a JPG that is already compressed. If image quality is poor, the fix is a better original, not a different format."
      ]
    }
  },

  "png-to-jpg-converter": {
    metaTitle: "PNG to JPG Converter - Convert PNG to JPG Free Online",
    metaDescription:
      "Convert PNG to JPG online for free. Upload a PNG, choose a quality between 40 and 95 and download a smaller JPG file. No sign-up and no watermark.",
    primaryKeyword: "png to jpg",
    secondaryKeywords: ["convert png to jpg", "png to jpeg", "reduce png size"],
    h1: "PNG to JPG Converter - Make Smaller JPG Files from PNG Images",
    intro:
      "Upload a PNG, set a JPG quality from 40 to 95 and download the converted file. JPG files are usually much smaller than PNGs for photos, which helps with uploads and page speed.",
    howTo: {
      title: "How to convert PNG to JPG",
      steps: [
        { title: "Upload the PNG", description: "Select the PNG image from your device." },
        { title: "Set the quality", description: "Use 80-90 for a good balance of size and sharpness. Leave it empty for the default." },
        { title: "Convert and download", description: "Run the tool and download the JPG." }
      ]
    },
    features: {
      title: "What changes in the conversion",
      items: [
        { title: "Smaller files", description: "JPG compression usually shrinks photographic PNGs a lot." },
        { title: "Adjustable quality", description: "A lower number gives a smaller file with more visible compression." },
        { title: "Transparency is flattened", description: "JPG cannot store transparent areas, so they are filled with white." }
      ]
    },
    useCases: {
      title: "When to use JPG instead of PNG",
      items: [
        { title: "Photos on websites", description: "Smaller files load faster on mobile." },
        { title: "Form uploads", description: "Many portals accept only JPG or limit file size." },
        { title: "Sharing", description: "JPG is supported nearly everywhere." }
      ]
    },
    faqs: [
      { question: "What quality should I choose?", answer: "80-90 is a good default for photos. Go lower only if you must hit a strict file size." },
      { question: "What happens to transparent areas?", answer: "JPG does not support transparency, so those areas become white. Keep the PNG if you need transparency." },
      { question: "Is PNG to JPG reversible?", answer: "No. JPG is lossy, so keep your original PNG if you may need the full quality later." },
      { question: "What is the difference between JPG and JPEG?", answer: "None. Both names stand for the same format." },
      { question: "How do I get a JPG under 50 KB?", answer: "Use Compress Image to KB, which accepts PNG files and finds the quality for a size limit." }
    ],
    limits: [
      "One PNG per run, up to 50 MB.",
      "Quality from 40 to 95. The default is 90.",
      "Transparent areas become white.",
      "Image dimensions stay the same."
    ],
    troubleshooting: [
      { problem: "Text looks blurry", fix: "JPG softens sharp edges. Use 95, or keep the PNG for screenshots." },
      { problem: "The JPG is not smaller", fix: "Simple graphics with few colours are often smaller as PNG." },
      { problem: "A white logo disappeared", fix: "It is now on a white background. Put the logo on a coloured background before converting." }
    ],
    related: ["compress-image-to-kb", "jpg-to-png-converter", "webp-to-jpg-converter", "image-compressor"],
    closing: {
      title: "Choosing the right quality setting",
      paragraphs: [
        "A quality of 85-90 is usually indistinguishable from the original at normal viewing size, while cutting file size noticeably. Drop towards 60 only when a portal enforces a strict limit, and check the result for blocky edges around text.",
        "Keep your original PNG. JPG compression discards information that cannot be restored later."
      ]
    }
  },

  "ip-address-finder": {
    metaTitle: "What Is My IP Address? - IP Lookup, Location & ISP",
    metaDescription:
      "Find your public IP address and look up details for any IP: approximate location, ISP and time zone. Free IP address finder with instant results, no sign-up.",
    primaryKeyword: "what is my ip address",
    secondaryKeywords: ["ip lookup", "ip address location", "find ip address details"],
    h1: "What Is My IP Address? Free IP Lookup with Location and ISP",
    intro:
      "Leave the field empty to see the public IP address you are using right now, or enter any IP address to look up its approximate location, internet provider and time zone.",
    howTo: {
      title: "How to look up an IP address",
      steps: [
        { title: "Choose what to check", description: "Leave the box empty for your own IP, or type another IP address." },
        { title: "Run the lookup", description: "Click the run button to fetch the details." },
        { title: "Read the results", description: "See the IP, approximate location, ISP and time zone." }
      ]
    },
    features: {
      title: "What the lookup shows",
      items: [
        { title: "Your public IP", description: "The address websites see when you connect." },
        { title: "Approximate location", description: "Usually accurate to country or city level, not a street address." },
        { title: "ISP information", description: "The network or provider that owns the address range." },
        { title: "Time zone", description: "The time zone associated with the location data." }
      ]
    },
    useCases: {
      title: "Why people check an IP address",
      items: [
        { title: "Network troubleshooting", description: "Confirm which public IP your router or VPN is using." },
        { title: "Allow-listing", description: "Get the IP you need to whitelist on a server or firewall." },
        { title: "Security checks", description: "See where a suspicious login or request came from." }
      ]
    },
    faqs: [
      { question: "How accurate is the location?", answer: "IP geolocation is approximate. It often points to your provider's regional hub, not your exact address." },
      { question: "Why does my IP change?", answer: "Most home connections use dynamic addresses that can change when the router restarts or on a schedule." },
      { question: "Does a VPN change the result?", answer: "Yes. With a VPN on, the tool shows the VPN server's IP and location." },
      { question: "Can this identify a person?", answer: "No. An IP address does not reveal someone's name or exact home location." },
      { question: "What is the difference between a public and a private IP?", answer: "The public address is given by your provider and seen by websites. Private addresses, such as 192.168.x.x, work only inside your home or office network." },
      { question: "How can I hide my IP address?", answer: "A VPN or the Tor browser shows websites another address. The VPN provider can still see your real one." }
    ],
    example: { input: "8.8.8.8", output: "The provider (Google), an approximate location in the United States and its time zone" },
    limits: [
      "Location is an estimate and can be wrong by a whole city or more.",
      "Private addresses such as 192.168.1.1 have no public information.",
      "It does not detect VPNs or name the person behind an address."
    ],
    troubleshooting: [
      { problem: "The city is wrong", fix: "Providers register addresses centrally. Mobile connections often show another city." },
      { problem: "I see an address with colons", fix: "That is IPv6, the newer format. Your connection can have an IPv4 and an IPv6 address at the same time." },
      { problem: "I need my computer's local address", fix: "Run ipconfig on Windows, or look in the network settings on a Mac or phone." }
    ],
    related: ["dns-lookup-tool", "ssl-checker", "http-header-checker", "website-uptime-checker"],
    closing: {
      title: "Understanding IP lookup results",
      paragraphs: [
        "An IP address identifies a network connection, not a person. Location data comes from public registries and commercial databases, so it is best used as a rough guide, for example to confirm the country a VPN exit is in.",
        "If the location or provider looks wrong for your own connection, that is normal when your ISP routes traffic through a regional hub or you use mobile data."
      ]
    }
  }
};

/** Copy for every tool, keyed by slug. Import this on the server only. */
export const toolSeoOverrides: Record<string, ToolSeo> = {
  ...popularToolContent,
  ...documentContent,
  ...imageContent,
  ...developerContent,
  ...textContent,
  ...everydayContent,
  ...networkContent,
  ...socialContent
};
