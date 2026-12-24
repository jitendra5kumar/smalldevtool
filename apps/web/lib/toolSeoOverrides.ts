import type { ToolConfig } from "./types";

type ToolSeo = NonNullable<ToolConfig["seo"]>;

/**
 * Hand-written, tool-specific SEO copy for the highest-demand tools.
 * Every statement below describes how the tool actually behaves today, including its limits.
 * Tools not listed here fall back to the generic generated content in `seo.ts`.
 */
export const toolSeoOverrides: Record<string, ToolSeo> = {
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
        { title: "Text stays selectable", description: "Text and links are kept, so the compressed file still works for searching and copying." },
        { title: "No watermark", description: "The output is your document only - nothing is added to it." }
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
      { question: "Are my files kept?", answer: "Files are sent over HTTPS, processed, and temporary copies are deleted automatically. Avoid uploading documents with highly sensitive data to any online tool." }
    ]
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
        { title: "DOCX output", description: "The result is a standard .docx file that opens in all major word processors." },
        { title: "No watermark", description: "Nothing is added to your converted document." }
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
      { question: "Is there a size limit?", answer: "The file is processed on our server, so PDFs up to roughly 3 MB work best. Bigger files may be rejected." },
      { question: "Is it free?", answer: "Yes. There is no sign-up, payment or watermark." }
    ]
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
        { title: "No watermark", description: "The merged document contains only your pages." },
        { title: "Up to three files at once", description: "Ideal for combining a cover page, a main document and an attachment." },
        { title: "Works in the browser", description: "No software to install on desktop or mobile." }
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
      { question: "Is there a size limit?", answer: "Small files are merged on our server. When the combined upload is larger than about 3 MB, the merge runs in your browser instead, so bigger PDFs usually still work, though very large files can be slow on older devices." }
    ]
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
        { title: "Download the PNG", description: "Preview the result on a checkered background and download the transparent PNG." }
      ]
    },
    features: {
      title: "What you get",
      items: [
        { title: "Transparent PNG output", description: "The background is removed and the subject keeps a clean alpha channel." },
        { title: "AI cut-out", description: "Handles people, products and animals better than simple colour-based removal." },
        { title: "Large images are resized", description: "Photos are scaled down to a maximum of about 1600 px on the longest side before processing to keep results fast." },
        { title: "No watermark", description: "The exported image is yours to use." }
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
      { question: "Are my photos stored?", answer: "Images are processed over HTTPS and temporary files are deleted automatically. Avoid uploading private images to any online service." }
    ]
  },

  "qr-code-generator": {
    metaTitle: "QR Code Generator - Create a Free QR Code Online",
    metaDescription:
      "Create a QR code for any URL or text in seconds. Free QR code generator with instant PNG download, no sign-up and no expiry. Works for links, Wi-Fi text and more.",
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
        { title: "No sign-up", description: "Generate as many codes as you need without an account." },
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
      { question: "Can I customise colours or add a logo?", answer: "Not in this version. The tool produces a standard black-on-white code, which scans most reliably." }
    ]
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
        { title: "Copy-friendly output", description: "Use the copy button to move the result straight into your code." },
        { title: "Free and unlimited", description: "No account and no daily cap." }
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
      { question: "Is my JSON sent to a server?", answer: "The text is sent to our API over HTTPS to be validated and formatted. Do not paste secrets such as API keys or passwords." },
      { question: "Why do I get an error?", answer: "The most common causes are trailing commas, single quotes instead of double quotes and unquoted keys. JSON is stricter than JavaScript object syntax." },
      { question: "Can it minify JSON?", answer: "This tool focuses on formatting and validation. For minifying, use a JavaScript or JSON minifier." },
      { question: "Is there a size limit?", answer: "Very large payloads (several MB) may be rejected. Format big files locally in your editor." }
    ]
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
        { title: "Adjustable length", description: "Match the length rules of any website or app." },
        { title: "Free, no account", description: "Generate as many passwords as you like." }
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
      { question: "How long should a password be?", answer: "Aim for 14 characters or more. Length matters more than adding one extra symbol." },
      { question: "Should I reuse a generated password?", answer: "No. Use a different password for every account and keep them in a reputable password manager." },
      { question: "Can I remember it?", answer: "Random passwords are hard to memorise by design. Store it in a password manager and protect that with a strong master password." }
    ]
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
        { title: "Reading time", description: "An estimate of how long a typical reader needs for the text." },
        { title: "Free and fast", description: "No sign-up and no length cap for normal use." }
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
      { question: "Are spaces included in the character count?", answer: "The tool reports the total characters in your text. If a platform counts without spaces, subtract the spaces yourself or check the platform's rule." },
      { question: "How is reading time calculated?", answer: "It divides the word count by an average adult reading speed, so treat it as an estimate." },
      { question: "Is my text saved?", answer: "Your text is sent to our server only to compute the result and is not published. Avoid pasting confidential material." }
    ]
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
        { title: "Quick comparisons", description: "Change the rate or tenure to compare offers side by side." },
        { title: "Free, no sign-up", description: "No personal data is requested." }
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
      { question: "Does it work for floating rates?", answer: "It assumes a constant rate. If your rate changes, recalculate with the new rate and remaining tenure." }
    ]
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
        { title: "Age on any date", description: "Check eligibility on a cut-off date for exams, jobs or admissions." },
        { title: "Instant", description: "No page reload or sign-up." },
        { title: "Free", description: "Use it as often as you like." }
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
      { question: "Is my date of birth stored?", answer: "It is used only to compute the result and is not displayed publicly." }
    ]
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
        { title: "camelCase and PascalCase", description: "Turn phrases into variable or class names." },
        { title: "Free", description: "No sign-up and no limit for everyday use." }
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
      { question: "Is my text stored?", answer: "It is processed only to return the converted result." }
    ],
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
        { title: "No extra quality loss", description: "PNG is lossless, so converting does not add compression artefacts." },
        { title: "Larger file", description: "PNG files are typically bigger than JPGs of the same image." },
        { title: "No transparency added", description: "JPG has no transparent areas, so the PNG will look the same as your JPG." },
        { title: "Free", description: "No watermark or account." }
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
      { question: "Is there a size limit?", answer: "Images up to about 3 MB are converted on our server. Larger images are converted directly in your browser, so typical phone photos work fine." }
    ],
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
        { title: "Transparency is flattened", description: "JPG cannot store transparent areas, so they are filled with a solid colour." },
        { title: "Free", description: "No watermark or sign-up." }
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
      { question: "What happens to transparent areas?", answer: "JPG does not support transparency, so those areas become a solid colour. Keep the PNG if you need transparency." },
      { question: "Is PNG to JPG reversible?", answer: "No. JPG is lossy, so keep your original PNG if you may need the full quality later." },
      { question: "Is it free?", answer: "Yes, with no watermark." }
    ],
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
      { question: "Can this identify a person?", answer: "No. An IP address does not reveal someone's name or exact home location." }
    ],
    closing: {
      title: "Understanding IP lookup results",
      paragraphs: [
        "An IP address identifies a network connection, not a person. Location data comes from public registries and commercial databases, so it is best used as a rough guide, for example to confirm the country a VPN exit is in.",
        "If the location or provider looks wrong for your own connection, that is normal when your ISP routes traffic through a regional hub or you use mobile data."
      ]
    }
  },
  // Only `intro` is set for these: it states the tool's limits, the rest uses the generated content.
  "plagiarism-checker": {
    intro:
      "Paste a text and a reference text to find sentences that match exactly. Without a reference, the tool looks for sentences repeated within your own text. It does not search the web or academic databases."
  },
  "backlink-checker": {
    intro:
      "Enter a website URL to look up its backlinks. Results depend on a live backlink data source. When none is available, the tool tells you so instead of showing sample data."
  },
  "keyword-rank-checker": {
    intro:
      "Enter a domain and a keyword to estimate where the site appears in search results. Positions vary by location, device and personalisation, so use Google Search Console for exact figures on your own site."
  }
};
