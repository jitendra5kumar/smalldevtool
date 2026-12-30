import type { ToolCategoryKey } from "./categories";

type CategoryContent = {
  /** Meta description, up to 160 characters. */
  description: string;
  intro: string;
  /** Typical task and the tool that solves it. */
  tasks: Array<{ task: string; slug: string; anchor: string }>;
  advice: { title: string; paragraphs: string[] };
};

export const categoryContent: Record<ToolCategoryKey, CategoryContent> = {
  "pdf-tools": {
    description: "Merge, split, compress, convert and edit PDF files online. Free tools with clear size limits and no watermark on your documents.",
    intro: "Everything for a PDF that has to be smaller, shorter, joined or in another format. Merging, splitting, editing and turning pages into images work in your browser. Compression and Office conversions run on our server and accept files up to about 3.3 MB.",
    tasks: [
      { task: "A portal rejects your PDF because it is too large", slug: "pdf-compressor", anchor: "Compress the PDF" },
      { task: "You need to send only two pages of a long document", slug: "split-pdf", anchor: "Extract the pages" },
      { task: "Several certificates must be uploaded as one file", slug: "merge-pdf", anchor: "Merge the PDFs" },
      { task: "Your documents are photos on your phone", slug: "jpg-to-pdf-converter", anchor: "Turn photos into a PDF" }
    ],
    advice: {
      title: "Which order works best?",
      paragraphs: [
        "Remove pages you do not need first, then merge, and compress last. Compressing several times lowers image quality with each run.",
        "Keep the original until you have checked the result, especially for scans and forms."
      ]
    }
  },
  "image-tools": {
    description: "Compress images to an exact KB, resize photos in cm or pixels, crop, convert JPG, PNG and WebP, or remove a background. Free and online.",
    intro: "Prepare photos, signatures, logos and screenshots for forms, websites and shops. Every tool here except the background remover works in your browser, so your picture is not uploaded.",
    tasks: [
      { task: "A form wants a photo under 50 KB", slug: "compress-image-to-kb", anchor: "Compress to a KB limit" },
      { task: "A form gives a size in cm or pixels", slug: "photo-signature-resizer", anchor: "Set the exact size" },
      { task: "A saved web image does not open", slug: "webp-to-jpg-converter", anchor: "Convert WebP to JPG" },
      { task: "A product photo needs a clean background", slug: "image-background-remover", anchor: "Remove the background" }
    ],
    advice: {
      title: "JPG, PNG or WebP?",
      paragraphs: [
        "Use JPG for photos and online forms, PNG for logos, screenshots and transparency, and WebP for your own website, where small files matter.",
        "Crop first, then resize, and compress last. That way the available KB go to the part of the picture that matters."
      ]
    }
  },
  "ai-tools": {
    description: "Generate business names, usernames, Instagram bios, captions, hashtags and sample data for testing. Free idea tools to edit and make your own.",
    intro: "Tools for the moment when you need ideas or sample data. Give a few details, take the best suggestion and edit it. Some tools use an AI service, others combine word lists, and each page says which.",
    tasks: [
      { task: "You are naming a company or product", slug: "business-name-generator", anchor: "Get name ideas" },
      { task: "Your usual username is taken", slug: "username-generator", anchor: "Find a username" },
      { task: "Your profile needs a clear bio", slug: "instagram-bio-generator", anchor: "Write an Instagram bio" },
      { task: "A test database needs neutral data", slug: "fake-address-generator", anchor: "Create sample addresses" }
    ],
    advice: {
      title: "How to get better suggestions",
      paragraphs: [
        "Be specific. \"Vegan bakery in Leeds\" gives better ideas than \"food\". Run a tool several times and combine the parts you like.",
        "Check names for trademarks and free domains, and leave personal or confidential details out of your prompts."
      ]
    }
  },
  "developer-tools": {
    description: "Format and validate JSON, decode Base64 and URLs, test regex, create UUIDs and minify code. Free developer tools that run in your browser.",
    intro: "Small jobs that interrupt real work: read a payload, decode a string, test a pattern. These tools run in your browser, so internal data stays on your machine.",
    tasks: [
      { task: "An API response is one long line", slug: "json-formatter", anchor: "Format the JSON" },
      { task: "A colleague wants the data in Excel", slug: "json-to-csv-converter", anchor: "Convert JSON to CSV" },
      { task: "A string ends with ==", slug: "base64-encoder-decoder", anchor: "Decode the Base64" },
      { task: "A pattern matches too much", slug: "regex-tester", anchor: "Test the regex" }
    ],
    advice: {
      title: "When to use a tool on your own machine",
      paragraphs: [
        "The minifiers here are handy for single files and snippets. For an application, let your build tool do it, so that you also get source maps.",
        "Never paste production secrets into any website, even when a page works in the browser."
      ]
    }
  },
  calculators: {
    description: "Free online calculators for loan EMI, salary, age, percentages, discounts and dates, plus a unit converter and a random number generator.",
    intro: "Quick answers with the method shown, so you can check them. Use them for loans, marks, sales, deadlines and age limits.",
    tasks: [
      { task: "You are comparing two loan offers", slug: "loan-emi-calculator", anchor: "Calculate the EMI" },
      { task: "An exam has an age limit on a cut-off date", slug: "age-calculator", anchor: "Check your exact age" },
      { task: "You need your marks as a percentage", slug: "percentage-calculator", anchor: "Calculate the percentage" },
      { task: "You are counting the days to a deadline", slug: "date-difference-calculator", anchor: "Count the days" },
      { task: "A job offer names only an hourly wage", slug: "salary-calculator", anchor: "Convert the salary" }
    ],
    advice: {
      title: "Before you rely on a number",
      paragraphs: [
        "Loan results leave out fees, insurance and taxes. Ask the lender for the full cost before you sign.",
        "For official age or date rules, check whether the first and last day are counted. Organisations differ."
      ]
    }
  },
  "security-network-tools": {
    description: "Create strong passwords and hashes, check SSL expiry and DNS records, look up an IP address, and see if a website is down. Free tools.",
    intro: "Create passwords and hashes, and look at a domain from the outside. The password and hash tools work in your browser. Domain checks run from our server.",
    tasks: [
      { task: "A website does not load for you", slug: "website-uptime-checker", anchor: "Check if it is down" },
      { task: "A browser warns about a certificate", slug: "ssl-checker", anchor: "Check the SSL dates" },
      { task: "Email or a domain stopped working", slug: "dns-lookup-tool", anchor: "Look up DNS records" },
      { task: "You are opening a new account", slug: "password-generator", anchor: "Create a password" }
    ],
    advice: {
      title: "Finding out why a website is down",
      paragraphs: [
        "Work from the outside in: check the status first, then DNS, then the SSL certificate, and the HTTP headers last.",
        "For passwords, use a different one for every account and keep them in a password manager. Hashes such as MD5 are not a safe way to store them."
      ]
    }
  },
  converters: {
    description: "Convert PDF to Word, Word to PDF, JPG to PNG, WebP to JPG, JSON to CSV, Markdown to HTML and more. Free online file converters.",
    intro: "All converters in one list, whatever the file type. Choose by the format you have and the format you need.",
    tasks: [
      { task: "You must edit a PDF as a document", slug: "pdf-to-word-converter", anchor: "PDF to Word" },
      { task: "A recruiter wants your CV as PDF", slug: "word-to-pdf-converter", anchor: "Word to PDF" },
      { task: "A form accepts only JPG", slug: "png-to-jpg-converter", anchor: "PNG to JPG" },
      { task: "A Markdown file belongs on a website", slug: "markdown-to-html-converter", anchor: "Markdown to HTML" }
    ],
    advice: {
      title: "What a conversion can and cannot do",
      paragraphs: [
        "A conversion changes the container, not the quality. A blurry JPG stays blurry as PNG, and a scanned PDF does not become editable text without OCR.",
        "Every conversion between document formats can move the layout a little, so keep the original and check the result."
      ]
    }
  },
  "text-tools": {
    description: "Count words, change text case, check grammar, compare texts, and create title tags, meta tags and sitemaps. Free writing and SEO tools.",
    intro: "Tools for writers, students and site owners: count and clean up text, compare two versions, and prepare titles, meta tags and sitemaps for a website.",
    tasks: [
      { task: "An essay has a word limit", slug: "word-counter", anchor: "Count the words" },
      { task: "Text arrived in CAPITAL LETTERS", slug: "text-case-converter", anchor: "Change the case" },
      { task: "A page needs a title and description", slug: "meta-tag-generator", anchor: "Create meta tags" },
      { task: "You want to compare a draft with its source", slug: "plagiarism-checker", anchor: "Compare two texts" }
    ],
    advice: {
      title: "Use the numbers with care",
      paragraphs: [
        "Scores and densities point to things worth a look. They are not targets, and search engines do not use them as such.",
        "Rewriting tools can change the meaning of a sentence. Read the result next to the original before you publish."
      ]
    }
  },
  "video-tools": {
    description: "Free YouTube tools: generate a video title from a topic and tone, and create tags and hashtags. With advice on what really gets clicks.",
    intro: "Two tools for the text around a YouTube video. Use them for a first idea, then edit until title and tags describe the video exactly.",
    tasks: [
      { task: "The video is ready, but the title is not", slug: "youtube-title-generator", anchor: "Generate a title" },
      { task: "The description needs hashtags", slug: "youtube-tag-generator", anchor: "Generate tags" },
      { task: "You also post the clip on other networks", slug: "hashtag-generator", anchor: "Get hashtags" }
    ],
    advice: {
      title: "Where to spend your time",
      paragraphs: [
        "Title and thumbnail decide whether people click, and the first 30 seconds decide whether they stay. Tags matter least.",
        "In YouTube Studio, compare click-through rate and average view duration before and after you change a title."
      ]
    }
  },
  "productivity-tools": {
    description: "Create a PDF invoice, build a resume, make a QR code or generate a strong password. Free tools for everyday work, with no account.",
    intro: "Finished documents and small helpers for work. Invoices and resumes are made in your browser, so names, addresses and prices stay on your device.",
    tasks: [
      { task: "A client is waiting for your bill", slug: "invoice-generator", anchor: "Create an invoice" },
      { task: "A job application needs a PDF resume", slug: "resume-builder", anchor: "Build a resume" },
      { task: "A poster should open a web page", slug: "qr-code-generator", anchor: "Make a QR code" },
      { task: "A new account needs a password", slug: "password-generator", anchor: "Create a password" }
    ],
    advice: {
      title: "Before you send a document",
      paragraphs: [
        "Open the PDF once and check names, amounts and dates. Use a file name the other person understands, such as invoice-014 or your own name.",
        "The forms remember your entries in this browser. On a shared computer, clear the form when you are done."
      ]
    }
  }
};
