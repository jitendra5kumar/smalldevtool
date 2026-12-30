import { defineContent, type ToolSeo } from "./define";

/** Copy for the tools added in December 2026. */
export const addedContent: Record<string, ToolSeo> = {
  "pdf-to-png-converter": defineContent({
    title: "PDF to PNG Converter - Sharp Page Images, Free",
    description: "Convert PDF pages to PNG at 96, 150 or 300 DPI. Text and lines stay sharp. Runs in your browser with no upload, account or watermark.",
    h1: "PDF to PNG Converter",
    intro: "Turn PDF pages into PNG images without JPG blur around letters and lines. Choose the pages and resolution. The file is converted on your own device.",
    keyword: "pdf to png",
    keywords: ["convert pdf to png", "pdf page to png", "pdf to png high resolution", "pdf to image"],
    howTo: "How to convert a PDF to PNG",
    steps: [
      ["Choose the PDF", "Files up to 50 MB work."],
      ["Set pages and resolution", "Leave the page field empty for all pages, or type 2, 5-8. 150 DPI suits screens and 300 DPI suits print."],
      ["Run the tool and download", "One page gives a PNG. Several pages give a ZIP file with numbered images."]
    ],
    example: { input: "US Letter page (8.5 x 11 inches), 150 DPI", output: "A PNG of 1275 x 1650 pixels", note: "Inches times DPI gives the size in pixels." },
    uses: [
      ["Diagrams and plans", "Keep thin lines and small labels readable."],
      ["Documentation", "Add a page of a manual to a wiki or help article."],
      ["Slides", "Place a chart from a report in a presentation."]
    ],
    limits: ["Up to 100 pages per run.", "The page background is white, not transparent.", "PNG files of photo pages can be several times larger than JPG.", "Password-protected PDFs do not work."],
    fixes: [
      ["The PNG is very large", "Use 96 or 150 DPI. For pages with photos, PDF to JPG gives much smaller files."],
      ["The text is still blurry", "The PDF contains a scan. Its own resolution is the limit."],
      ["\"Password-protected\" appears", "Open the PDF with its password, print or save it as a new PDF, and use that copy."]
    ],
    faqs: [
      ["PNG or JPG for PDF pages?", "PNG for text, tables and drawings that must stay crisp. JPG for photos and for forms with a size limit."],
      ["Can I get a transparent background?", "No. The page is drawn on white, as it would be printed."],
      ["How do I convert only one page?", "Type its number in the page field. You then get a plain PNG instead of a ZIP file."],
      ["Does the PNG keep links?", "No. An image has no links and no selectable text."],
      ["Is the PDF sent to a server?", "No. Your browser draws the pages, and the file stays on your device."]
    ],
    related: ["pdf-to-jpg-converter", "split-pdf", "image-compressor", "png-to-pdf-converter"]
  }),
  "png-to-pdf-converter": defineContent({
    title: "PNG to PDF Converter - Several Images in One PDF",
    description: "Convert PNG images to PDF in your browser. Add several files, put them in order and download one PDF. No quality loss, upload or watermark.",
    h1: "PNG to PDF Converter",
    intro: "Add one or more PNG images and get a single PDF with one image per page. The pictures are stored without quality loss and never leave your device.",
    keyword: "png to pdf",
    keywords: ["convert png to pdf", "png images to pdf", "combine png into pdf", "screenshot to pdf"],
    howTo: "How to convert PNG to PDF",
    steps: [
      ["Add the PNG files", "Choose them together or one after another, up to 50 MB each."],
      ["Put them in order", "Use the arrows. The first file becomes page 1."],
      ["Run the tool and download", "Check the pages in the preview, then save the PDF."]
    ],
    example: { input: "step-1.png, step-2.png, step-3.png", output: "One PDF with 3 pages, in that order" },
    uses: [
      ["Screenshots", "Send several screenshots as one document for a support case."],
      ["Designs", "Share drafts with someone who only needs to look at them."],
      ["Scans", "Bundle scanned pages that your scanner saved as PNG."]
    ],
    limits: ["PNG files only. JPG to PDF also accepts JPG and WebP.", "Pages take the size of each image and are not forced to A4 or Letter.", "Text in the images is not recognised, so the PDF is not searchable."],
    fixes: [
      ["The PDF is large", "PNG photos take a lot of space. Convert them with PNG to JPG first, then use JPG to PDF."],
      ["The pages have different sizes", "Each page follows its image. Resize the images to the same width and height first."],
      ["My file is not accepted", "It may be a WebP or JPG with another name. Use JPG to PDF, which accepts both."]
    ],
    faqs: [
      ["Is there a loss of quality?", "No. The pixels are stored in the PDF unchanged."],
      ["What happens to transparent areas?", "They stay transparent in the PDF, so they look white on a normal page."],
      ["Can I print the result on A4?", "Yes. Choose \"Fit to page\" in the print dialog."],
      ["How many images can I add?", "There is no fixed number. The memory of your device is the limit."],
      ["Are my images uploaded?", "No. The PDF is made in your browser."]
    ],
    related: ["jpg-to-pdf-converter", "merge-pdf", "pdf-compressor", "png-to-jpg-converter"]
  }),
  "character-counter": defineContent({
    title: "Character Counter - Count Letters With & Without Spaces",
    description: "Count characters with and without spaces while you type. See what is left for page titles, meta descriptions, SMS, X posts and Instagram.",
    h1: "Character Counter",
    intro: "Type or paste text to see its length at once, with and without spaces. The tool also shows how much room is left for common limits, such as a post on X or an SMS.",
    keyword: "character counter",
    keywords: ["character count", "letter counter", "characters with spaces", "sms character counter", "count characters online"],
    howTo: "How to count characters",
    steps: [
      ["Add your text", "The numbers update while you type."],
      ["Check the limit you need", "The list shows how many characters are left or how many are too many."],
      ["Shorten and copy", "Edit the text in the box until it fits, then copy it."]
    ],
    example: { input: "Hello, world! 👋", output: "Characters: 15\nCharacters without spaces: 13\nLetters: 10\nDigits: 0\nSpaces: 2\nWords: 3\nLines: 1\nSize in UTF-8: 18 bytes\nSMS messages needed: 1", note: "The list of common limits follows below these lines." },
    uses: [
      ["Search snippets", "Keep a title near 60 and a description near 160 characters."],
      ["SMS", "See when a message is split into two and costs more."],
      ["Forms", "Fit an answer into a field with a character limit."]
    ],
    limits: ["Search engines cut titles by width in pixels, so 60 and 160 are guides.", "X counts links and some characters differently, so a post with a link can show another number there.", "An emoji counts as one character here. Some forms count it as two or more."],
    fixes: [
      ["A form says my text is too long", "It may count line breaks as two characters or measure bytes. Compare with the UTF-8 size."],
      ["One emoji turns my SMS into several", "Emoji and letters such as ş switch the SMS to an alphabet with only 70 characters per message."],
      ["The number differs from Word", "Word shows characters without spaces first. Compare the same line."]
    ],
    faqs: [
      ["Do spaces count as characters?", "In most limits, yes. The tool shows both numbers."],
      ["How many characters fit in one SMS?", "160 with the standard alphabet and 70 with emoji or most other scripts. Longer messages are split into parts of 153 or 67."],
      ["How many characters can a post on X have?", "280 without a paid plan."],
      ["What is the difference between characters and bytes?", "A character is what you see. In UTF-8, an English letter takes 1 byte, é takes 2 and most emoji take at least 4."],
      ["Is my text stored?", "No. It is counted in your browser."]
    ],
    related: ["word-counter", "text-case-converter", "seo-title-generator", "meta-tag-generator"]
  }),
  "duplicate-line-remover": defineContent({
    title: "Duplicate Line Remover - Clean Up Lists Online",
    description: "Remove duplicate lines from a list and keep the first of each. Ignore case or extra spaces, drop empty lines and sort from A to Z.",
    h1: "Remove Duplicate Lines from a List",
    intro: "Paste a list with one entry per line. Repeated lines disappear, the first of each stays, and the order is kept unless you want it sorted.",
    keyword: "remove duplicate lines",
    keywords: ["duplicate line remover", "remove duplicates from list", "delete repeated lines", "unique lines online"],
    howTo: "How to remove duplicate lines",
    steps: [
      ["Paste the list", "One entry per line, for example copied from a spreadsheet column."],
      ["Choose what counts as equal", "Decide whether case and spaces around a line matter."],
      ["Copy the clean list", "It updates while you change the options."]
    ],
    example: { input: "apple\nbanana\napple\ncherry\nbanana", output: "apple\nbanana\ncherry" },
    uses: [
      ["Email lists", "Keep one copy of each address before you import a list."],
      ["Keywords", "Merge lists from several sources."],
      ["Logs", "Reduce repeated messages to the different ones."]
    ],
    limits: ["Whole lines are compared, not single words.", "The first copy of a line is the one that stays.", "Similar but different entries, such as \"St.\" and \"Street\", are both kept."],
    fixes: [
      ["Two equal lines are still there", "They differ in case or in an invisible character. Turn on \"Ignore upper and lower case\" and keep \"Ignore spaces\" on."],
      ["My list is in one line with commas", "Replace the commas with line breaks in an editor first."],
      ["The indentation is gone", "Set \"Ignore spaces around lines\" to no."]
    ],
    faqs: [
      ["Does the order change?", "Only if you choose A to Z or Z to A. Otherwise the lines stay in their original order."],
      ["Can I remove duplicates in Excel instead?", "Yes, with Data, Remove Duplicates. This tool is quicker for plain text."],
      ["Are empty lines duplicates?", "Yes, only one empty line stays. Use the option to remove all of them."],
      ["Does it work for code?", "It works, but repeated lines in code are often needed. Check the result."],
      ["Is my list uploaded?", "No. It is processed in your browser."]
    ],
    related: ["text-diff-checker", "word-counter", "text-case-converter", "json-to-csv-converter"]
  }),
  "text-diff-checker": defineContent({
    title: "Text Diff Checker - Compare Two Texts Line by Line",
    description: "Compare two texts or code files online. Added and removed lines are marked, and you can ignore case or spaces. Nothing is uploaded.",
    h1: "Text Diff Checker - Compare Two Texts",
    intro: "Paste an old and a new version to see which lines changed. Removed lines start with a minus and added lines with a plus, as in Git.",
    keyword: "text diff checker",
    keywords: ["compare two texts", "diff checker", "text compare online", "find difference between two texts"],
    howTo: "How to compare two texts",
    steps: [
      ["Paste the original", "This is the older version."],
      ["Paste the changed text", "The comparison appears at once."],
      ["Read the marked lines", "Minus means removed, plus means added. Other lines are the same in both."]
    ],
    example: { input: "Original:\nPrice: 10\nColour: red\nSize: M\n\nChanged:\nPrice: 12\nColour: red\nSize: M\nStock: 4", output: "2 added, 1 removed, 2 unchanged lines\n\n- Price: 10\n+ Price: 12\n  Colour: red\n  Size: M\n+ Stock: 4" },
    uses: [
      ["Contracts and drafts", "Find what the other side changed in a new version."],
      ["Config files", "See why one server behaves differently from another."],
      ["Code snippets", "Compare two versions without a repository."]
    ],
    limits: ["Lines are compared, so a one-word change marks the whole line.", "Moved lines appear as removed and added.", "Text only. Copy it out of Word or PDF files first."],
    fixes: [
      ["Every line is marked as changed", "Indentation differs. Set \"Ignore extra spaces\" to yes."],
      ["A long paragraph is one big change", "It is a single line. Break both texts into sentences first."],
      ["Two lines look the same but are marked", "Check for capital letters, or for straight and curly quotes."]
    ],
    faqs: [
      ["Can I compare two Word documents?", "Copy the text of both into the boxes. For formatting changes, use Review, Compare in Word."],
      ["Is this a plagiarism checker?", "No. It shows differences between two versions. The plagiarism checker looks for sentences they share."],
      ["Does it work with code?", "Yes, with any plain text, including JSON, CSS and SQL."],
      ["Can I save the result?", "Yes. Copy it or download it as a .diff file."],
      ["Are my texts uploaded?", "No. The comparison runs in your browser."]
    ],
    related: ["duplicate-line-remover", "plagiarism-checker", "json-formatter", "word-counter"]
  }),
  "json-validator": defineContent({
    title: "JSON Validator - Find the Line of a JSON Error",
    description: "Check whether JSON is valid. Errors show the line, column and the code around them. Valid data gets a summary of keys and depth. No upload.",
    h1: "JSON Validator",
    intro: "Paste JSON to check its syntax while you type. If something is wrong, you see the line, the column and the place in the code.",
    keyword: "json validator",
    keywords: ["validate json", "json checker", "json syntax error", "json lint online", "check json online"],
    howTo: "How to validate JSON",
    steps: [
      ["Paste the JSON", "The check starts at once."],
      ["Go to the reported place", "The mistake is there or just before it, often on the line above."],
      ["Fix it and check again", "The message changes as soon as the text is valid or the next error is found."]
    ],
    example: { input: "{\"name\": \"Asha\", \"age\": 30}", output: "Valid JSON\nTop level: object\nObjects: 1\nArrays: 0\nKeys: 2\nDeepest level: 1" },
    uses: [
      ["Config files", "Check package.json or an app setting before you deploy."],
      ["API requests", "Find out why a server answers with 400 Bad Request."],
      ["Structured data", "Check the syntax of JSON-LD before you add it to a page."]
    ],
    limits: ["Syntax only. It does not compare the data with a JSON Schema.", "Errors are reported one at a time, starting with the first.", "Comments and trailing commas are errors, because standard JSON does not allow them."],
    fixes: [
      ["\"Expected double-quoted property name\"", "Usually a comma after the last entry. Remove it."],
      ["Error at the first character", "The text may be an HTML error page, or use single quotes instead of double quotes."],
      ["Error inside a long text value", "Line breaks and double quotes inside a value must be written as \\n and \\\"."]
    ],
    faqs: [
      ["What is the difference between this and the JSON formatter?", "The validator tells you where an error is. The formatter indents valid JSON so that you can read it."],
      ["Are single quotes allowed in JSON?", "No. Keys and text values need double quotes."],
      ["Can JSON contain comments?", "Not standard JSON. Some programs accept JSONC, which allows them."],
      ["Is a single number valid JSON?", "Yes. Any value can be at the top level, including a number, a text or null."],
      ["Is my JSON uploaded?", "No. It is checked in your browser."]
    ],
    related: ["json-formatter", "json-to-csv-converter", "regex-tester", "text-diff-checker"]
  }),
  "html-formatter": defineContent({
    title: "HTML Formatter - Beautify and Indent HTML Online",
    description: "Format minified or messy HTML with clean indentation of 2 spaces, 4 spaces or tabs. Scripts, styles and pre blocks are left unchanged.",
    h1: "HTML Formatter",
    intro: "Paste HTML that is hard to read and get it back with one block per line and clean indentation. It formats the code and does not change your content.",
    keyword: "html formatter",
    keywords: ["html beautifier", "format html", "indent html", "pretty print html", "unminify html"],
    howTo: "How to format HTML",
    steps: [
      ["Paste the HTML", "A full page or a part of one."],
      ["Choose the indentation", "2 spaces, 4 spaces or a tab."],
      ["Run the tool", "Copy the result or download it as an .html file."]
    ],
    example: { input: "<ul><li>One</li><li><a href=\"/two\">Two</a></li></ul>", output: "<ul>\n  <li>One</li>\n  <li><a href=\"/two\">Two</a></li>\n</ul>" },
    uses: [
      ["Reading page source", "Understand the structure of a minified page."],
      ["Email templates", "Clean up code from a visual editor before you change it."],
      ["Before a comparison", "Format two versions the same way, then compare them."]
    ],
    limits: ["Code inside script and style elements is not indented.", "Missing closing tags are not added.", "Template languages such as JSX, Blade or Handlebars are treated as text and may be indented oddly."],
    fixes: [
      ["The indentation drifts to the right", "A closing tag is missing above the place where it starts. Run the HTML through the W3C validator to find it."],
      ["Links and bold text stay on one line", "That is on purpose. A line break inside a sentence could add a visible space."],
      ["My script is still one long line", "Scripts are left alone so that they keep working. Format them in your editor."]
    ],
    faqs: [
      ["Does formatting change how the page looks?", "It should not. Line breaks are only added around block elements, where browsers ignore them."],
      ["Can it repair broken HTML?", "No. It shows the structure, which often makes the mistake easy to see."],
      ["Should I publish formatted or minified HTML?", "Either works. Edit the formatted version and minify a copy if size matters."],
      ["2 spaces, 4 spaces or tabs?", "Follow your project. Two spaces are common for HTML because it is deeply nested."],
      ["Is my code uploaded?", "No. It is formatted in your browser."]
    ],
    related: ["html-minifier", "markdown-to-html-converter", "css-minifier", "text-diff-checker"]
  }),
  "uuid-generator": defineContent({
    title: "UUID Generator - Create v4 and v7 UUIDs in Bulk",
    description: "Generate up to 1,000 UUIDs at once, random version 4 or time-sorted version 7, in lowercase or uppercase. Created in your browser.",
    h1: "UUID Generator",
    intro: "Create unique IDs for databases, tests and files. Choose version 4 for fully random IDs or version 7 for IDs that sort by time.",
    keyword: "uuid generator",
    keywords: ["generate uuid", "guid generator", "uuid v4", "uuid v7", "random uuid online"],
    howTo: "How to generate UUIDs",
    steps: [
      ["Enter how many you need", "From 1 to 1000."],
      ["Choose the version", "v4 is the usual choice. v7 suits database keys."],
      ["Run the tool and copy", "You get one UUID per line."]
    ],
    example: { input: "2 UUIDs, v4 (random), lowercase", output: "3f0c1a9e-7b52-4d1e-9c38-5a6b0f2d7e41\nb81d6f04-2e97-4a35-8f60-c47a19e3d25b", note: "Your result will be different each time." },
    uses: [
      ["Database keys", "Create IDs without asking the database for the next number."],
      ["Test data", "Fill fixtures with IDs that do not collide."],
      ["File names", "Avoid overwriting files with the same name."]
    ],
    limits: ["Up to 1000 per run.", "Versions 1, 3 and 5 are not available.", "A v7 UUID shows when it was created, so do not use it where that must stay private."],
    fixes: [
      ["My program rejects the UUID", "Check whether it expects braces, no hyphens or uppercase letters."],
      ["Inserts in my database became slow", "Random v4 keys spread over the whole index. v7 keys are added at the end."],
      ["I need the same ID for the same input", "That is version 5, which most programming languages can create from a name."]
    ],
    faqs: [
      ["What is the difference between UUID and GUID?", "None in practice. GUID is the name Microsoft uses."],
      ["Can two UUIDs be the same?", "In theory. A v4 UUID has 122 random bits, so a collision is not a practical concern."],
      ["Should I choose v4 or v7?", "v7 for new database keys, because it sorts by time. v4 when the creation time must not be visible."],
      ["Are UUIDs secret?", "They are hard to guess, but they are identifiers and not passwords. Do not use one as the only protection of private data."],
      ["Where does the randomness come from?", "From the cryptographic random generator of your browser."]
    ],
    related: ["random-number-generator", "password-generator", "sha256-hash-generator", "json-formatter"]
  }),
  "salary-calculator": defineContent({
    title: "Salary Calculator - Hourly to Yearly Pay & Back",
    description: "Convert hourly, daily, weekly, monthly or yearly pay into each other. Set your hours and paid weeks, and see pay after a percentage of deductions.",
    h1: "Salary Calculator - Hourly, Monthly and Yearly Pay",
    intro: "Enter your pay for an hour, day, week, month or year and see what it is for the others. Works for any currency.",
    keyword: "salary calculator",
    keywords: ["hourly to salary", "salary to hourly", "annual salary calculator", "monthly pay calculator", "hourly wage calculator"],
    howTo: "How to convert a salary",
    steps: [
      ["Enter the amount and period", "For example 25 per hour or 52000 per year."],
      ["Adjust your working time", "Leave the fields empty for 40 hours, 5 days and 52 paid weeks."],
      ["Add deductions if you like", "Enter one percentage for tax and other deductions to see an estimate of your take-home pay."]
    ],
    example: { input: "25 per hour, 40 hours, 5 days, 52 weeks", output: "Pay\nPer Year: 52,000.00\nPer Month: 4,333.33\nPer Week: 1,000.00\nPer Day: 200.00\nPer Hour: 25.00\n\nBased on 40 hours and 5 days a week, 52 paid weeks a year." },
    uses: [
      ["Comparing job offers", "Put an hourly wage and a yearly salary on the same scale."],
      ["Freelancers", "See what an hourly rate means for a year with fewer paid weeks."],
      ["Part-time work", "Work out the pay for fewer hours."]
    ],
    limits: ["It does not know the tax rules of any country. Deductions are the percentage you enter.", "Overtime, bonuses and allowances are not included.", "A month is one twelfth of a year, not four weeks."],
    fixes: [
      ["My payslip shows another amount", "Payslips include tax bands, insurance and allowances. Use the payslip or your tax office for exact numbers."],
      ["The monthly pay is higher than four weeks", "A year has 52 weeks, so a month has about 4.33."],
      ["I am not paid during holidays", "Lower the paid weeks per year, for example to 48."]
    ],
    faqs: [
      ["How do I convert an hourly wage to a yearly salary?", "Multiply by the hours per week and then by 52. With 40 hours, that is the hourly wage times 2,080."],
      ["How much is 60,000 a year per hour?", "About 28.85 with 40 hours a week and 52 paid weeks."],
      ["Which deduction percentage should I enter?", "Divide the deductions on a recent payslip by the gross pay and multiply by 100."],
      ["Do paid holidays count as paid weeks?", "Yes. Keep 52 if you are paid during your holidays."],
      ["Is my salary sent anywhere?", "No. The calculation runs in your browser."]
    ],
    related: ["percentage-calculator", "loan-emi-calculator", "date-calculator", "invoice-generator"]
  }),
  "unit-converter": defineContent({
    title: "Unit Converter - Length, Weight, Temperature & More",
    description: "Convert inches to cm, pounds to kg, Fahrenheit to Celsius, acres, gallons, speed and data sizes. Results update while you type.",
    h1: "Unit Converter",
    intro: "Choose two units and type a value. The converter covers length, weight, volume, area, speed, data, time and temperature, and uses exact definitions.",
    keyword: "unit converter",
    keywords: ["convert units", "inches to cm", "kg to pounds", "fahrenheit to celsius", "measurement converter"],
    howTo: "How to convert units",
    steps: [
      ["Enter the value", "Decimals and negative temperatures work."],
      ["Choose the first unit", "The second list then shows only units that fit."],
      ["Choose the second unit", "Read the result, and the value of one unit below it."]
    ],
    example: { input: "5 foot to centimetre", output: "5 foot = 152.4 centimetre\n1 foot = 30.48 centimetre" },
    uses: [
      ["Recipes", "Turn US cups and ounces into millilitres and grams."],
      ["Shopping abroad", "Check sizes and weights in the units you know."],
      ["School and work", "Check a result in a report or homework."]
    ],
    limits: ["Volume cannot be converted to weight, because that depends on the ingredient.", "Currencies are not included, because rates change all the time.", "Results show up to 10 significant digits."],
    fixes: [
      ["A cup or gallon gives an unexpected result", "US and UK units differ. A UK gallon is about 20% larger than a US gallon."],
      ["My disk shows fewer gigabytes", "Windows counts in gibibytes. 500 gigabytes are about 466 gibibytes."],
      ["I need feet and inches together", "Convert to inches and divide by 12. The remainder is the inches."]
    ],
    faqs: [
      ["How many centimetres are in an inch?", "Exactly 2.54."],
      ["How do I convert Fahrenheit to Celsius?", "Subtract 32, multiply by 5 and divide by 9. 68 °F is 20 °C."],
      ["How many pounds are in a kilogram?", "About 2.20462."],
      ["What is the difference between a megabyte and a mebibyte?", "A megabyte is 1,000,000 bytes and a mebibyte is 1,048,576."],
      ["Is a ton the same everywhere?", "No. A metric ton is 1,000 kg and a US ton is about 907 kg."]
    ],
    related: ["percentage-calculator", "date-difference-calculator", "image-resizer", "salary-calculator"]
  }),
  "date-calculator": defineContent({
    title: "Date Calculator - Add or Subtract Days from a Date",
    description: "Add or subtract days, weeks, months, years or working days from a date and see the weekday. Clear rules for the end of a month.",
    h1: "Date Calculator - Add Days, Months or Working Days",
    intro: "Find the date a number of days, weeks, months, years or working days before or after another. The weekday is shown too.",
    keyword: "date calculator",
    keywords: ["add days to date", "days from today", "working days calculator", "date plus 90 days", "subtract days from date"],
    howTo: "How to add days to a date",
    steps: [
      ["Choose the start date", "The start date itself is not counted."],
      ["Choose add or subtract", "Then enter the number and the unit."],
      ["Read the result", "You see the date, the weekday and the number of calendar days between."]
    ],
    example: { input: "2 March 2026, add 10 working days", output: "Result: Monday, 16 March 2026\nDate: 2026-03-16\nStart: Monday, 2 March 2026\nCalendar days between: 14" },
    uses: [
      ["Deadlines", "Find the last day of a 30-day or 90-day period."],
      ["Contracts", "Work out the last day to give notice."],
      ["Deliveries", "Turn \"10 working days\" into a date."]
    ],
    limits: ["Working days are Monday to Friday. Public holidays are not taken out.", "If the target month is shorter, the last day of that month is used. 31 January plus one month is 28 or 29 February.", "Legal deadlines can follow other rules, so check them with the office concerned."],
    fixes: [
      ["The result is one day off", "Some rules count the start date as day 1. Subtract one day in that case."],
      ["A holiday falls into the period", "Add one working day for each public holiday."],
      ["I want the days between two dates", "Use the date difference calculator."]
    ],
    faqs: [
      ["What date is 90 days from today?", "Enter today as the start date, choose add and type 90 days."],
      ["Is one month the same as 30 days?", "No. One month after 15 January is 15 February, which is 31 days."],
      ["How are leap years handled?", "29 February is included. 29 February 2028 plus one year is 28 February 2029."],
      ["How many working days are in a year?", "About 260 or 261 from Monday to Friday, before public holidays."],
      ["Can I go back in time?", "Yes. Choose subtract."]
    ],
    related: ["date-difference-calculator", "age-calculator", "salary-calculator", "invoice-generator"]
  }),
  "invoice-generator": defineContent({
    title: "Free Invoice Generator - Make a PDF Invoice Online",
    description: "Create a PDF invoice with your logo, items, discount and tax. 17 currencies, no account and no watermark. Your data stays in your browser.",
    h1: "Free Invoice Generator",
    intro: "Fill in your details, the customer and the items, and download a clean PDF invoice. Totals, discount and tax are calculated for you.",
    keyword: "invoice generator",
    keywords: ["free invoice generator", "create invoice pdf", "invoice maker", "gst invoice", "freelance invoice"],
    howTo: "How to create an invoice",
    steps: [
      ["Enter both parties", "The first line under From and Bill to is printed in bold. Add address and tax number below it."],
      ["Add the items", "Give each a description, quantity and price without tax."],
      ["Set discount and tax", "Name the tax as you need it, such as GST or VAT. The discount comes off before tax."],
      ["Create and download", "Check the preview and save the PDF."]
    ],
    example: { input: "Website design, 10 x 80.00 USD\nDiscount 5%, VAT 20%", output: "Subtotal: 800.00\nDiscount: 40.00\nVAT: 152.00\nTotal: 912.00", note: "Tax is calculated on 760.00, the amount after the discount." },
    uses: [
      ["Freelancers", "Bill a client without accounting software."],
      ["Small shops", "Make a proper invoice for a single order."],
      ["Quotes and receipts", "Change the heading to Quote or Receipt."]
    ],
    limits: ["One tax rate for the whole invoice.", "The PDF writes the currency as a code, such as INR or EUR, not as a symbol.", "It does not number invoices for you or send them.", "Rules for invoices differ by country. Check which details yours must contain."],
    fixes: [
      ["My details are gone", "They are kept only in the browser you used. Private windows and cleared browser data remove them."],
      ["I need two tax rates", "Make one invoice per rate, or add the tax as a separate item and leave the tax field empty."],
      ["The logo looks small", "It is fitted into a fixed area. Crop empty space around it with the image cropper."]
    ],
    faqs: [
      ["What must an invoice contain?", "Usually both names and addresses, a unique number, the date, the items, tax and the total. Many countries also require tax numbers."],
      ["Is this invoice valid for GST or VAT?", "It has fields for the common details, but the rules depend on your country and business. Ask your tax adviser if you are not sure."],
      ["Is there a watermark?", "No. The PDF contains only what you enter."],
      ["Are my customer details uploaded?", "No. The PDF is made in your browser, and the form is saved on your device for next time."],
      ["Can I change an invoice later?", "The last one stays in the form. For older ones, keep the PDF and enter the data again."]
    ],
    related: ["percentage-calculator", "discount-calculator", "merge-pdf", "date-calculator"]
  }),
  "resume-builder": defineContent({
    title: "Free Resume Builder - Write and Download a PDF",
    description: "Build a simple one-column resume and download it as a PDF with real, selectable text. No account, no watermark, and nothing is uploaded.",
    h1: "Free Resume Builder",
    intro: "Fill in a form and get a clean, one-column resume as a PDF. The text can be selected and copied, which helps application systems read it.",
    keyword: "resume builder",
    keywords: ["free resume builder", "cv maker", "resume pdf", "ats friendly resume", "simple resume maker"],
    howTo: "How to make a resume",
    steps: [
      ["Enter your contact details", "Use an email address you check often."],
      ["Add jobs and education", "Newest first. Write one result per line, with numbers where you have them."],
      ["Create the PDF", "Check the preview, change what you need and download it."]
    ],
    example: { input: "Name, headline, one job with three points, one degree, skills", output: "A one-page PDF with the sections Experience, Education and Skills", note: "Empty sections are left out." },
    uses: [
      ["First job", "Start with education, projects and skills when you have little experience."],
      ["Online portals", "Upload a PDF that software can read."],
      ["Different applications", "Change the headline and skills for each job and download again."]
    ],
    limits: ["One design with one column and no photo.", "It does not write the text or rate your resume.", "Scripts such as Hindi or Arabic are placed as images, so that text cannot be selected.", "It cannot import an existing PDF."],
    fixes: [
      ["The resume has more than one page", "Shorten older jobs to one or two points. One page is enough for most people in the first ten years."],
      ["My entries are gone", "They are kept only in the browser you used. Private windows and cleared browser data remove them."],
      ["A portal asks for a Word file", "Convert the PDF with PDF to Word and check the layout."]
    ],
    faqs: [
      ["Is it friendly to applicant tracking systems?", "It uses a single column, standard headings and real text, which these systems can usually read. No tool can promise how a certain system rates you."],
      ["A4 or Letter?", "Letter for the United States and Canada, A4 for most other countries."],
      ["Should I add a photo?", "Not in the US or UK. In some countries it is still common, but this builder has no photo field."],
      ["What should I write under a job?", "What you achieved, not only your tasks. \"Cut support tickets by 30%\" says more than \"Handled support\"."],
      ["Who can see my data?", "Only you. The PDF is made in your browser, and the form is saved on your device."]
    ],
    related: ["word-to-pdf-converter", "merge-pdf", "grammar-checker", "pdf-compressor"]
  })
};
