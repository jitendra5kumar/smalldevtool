import { defineContent, type ToolSeo } from "./define";

export const documentContent: Record<string, ToolSeo> = {
  "split-pdf": defineContent({
    title: "Split PDF Online - Extract or Remove Pages for Free",
    description: "Split a PDF in your browser. Type the pages to keep or remove, such as 1-3, 7, and download a new PDF. The file is never uploaded.",
    h1: "Split PDF - Extract or Remove Pages",
    intro: "Pull a few pages out of a long PDF, or drop the ones you do not need. Type page numbers and ranges, and download a new PDF. The work happens in your browser, so the document stays on your device.",
    keyword: "split pdf",
    keywords: ["extract pages from pdf", "remove pages from pdf", "delete pdf pages", "split pdf without uploading"],
    howTo: "How to split a PDF",
    steps: [
      ["Choose the PDF", "Select a file from your device. It is opened in the browser and not uploaded."],
      ["Type the pages", "Use commas and ranges, for example 1-3, 7. Then choose whether to keep or remove those pages."],
      ["Run and download", "Check the preview, then download the new PDF. Your original file is not changed."]
    ],
    example: { input: "A 12-page contract\nPages: 1-2, 12\nMode: keep only these pages", output: "A 3-page PDF with pages 1, 2 and 12, in that order", note: "Pages come out in the order you type them, so 12, 1-2 would put the last page first." },
    uses: [
      ["Send only what was asked for", "Share the signature page or one bank statement month instead of the whole file."],
      ["Clean up scans", "Remove blank pages and cover sheets from a scanned document."],
      ["Reorder a short document", "List the pages in a new order, such as 3, 1, 2, to rearrange them."]
    ],
    limits: ["One PDF at a time, up to 50 MB.", "Output is a single PDF. To make several files, run the tool once per section.", "Password-protected PDFs must be unlocked first.", "Bookmarks and form logic from the original may not carry over."],
    fixes: [
      ["\"Out of range\" message", "The PDF has fewer pages than you typed. The message shows the real page count, which can differ from the numbers printed on the pages."],
      ["The page numbers seem shifted", "Count from the first sheet of the file. A cover page is page 1 even if the document prints \"1\" on a later page."],
      ["The new file is almost as large as the original", "Shared images and fonts are copied with the pages. Run the result through the PDF compressor."]
    ],
    faqs: [
      ["How do I extract one page from a PDF?", "Type that page number, for example 5, keep the default mode and run the tool. You get a one-page PDF."],
      ["Can I delete pages instead of extracting them?", "Yes. Enter the pages you want gone and choose \"remove these pages\"."],
      ["Is my PDF uploaded anywhere?", "No. The file is read and rewritten by code running in your browser. Your document is not sent to our server or to anyone else."],
      ["Does splitting reduce quality?", "No. Pages are copied as they are. Text stays selectable and images are not recompressed."],
      ["How do I split a PDF into two files?", "Run it twice: once with 1-10 and once with 11-20, for example, and download each result."]
    ],
    related: ["merge-pdf", "pdf-compressor", "pdf-to-jpg-converter", "pdf-to-word-converter"]
  }),
  "word-to-pdf-converter": defineContent({
    title: "Word to PDF Converter - DOC & DOCX to PDF Free",
    description: "Convert a Word document to PDF online. Upload a DOC or DOCX file up to about 3.3 MB and download a PDF that looks the same on every device.",
    h1: "Word to PDF Converter for DOC and DOCX",
    intro: "Upload a Word document and get a PDF that keeps its layout on any phone or computer. You do not need Microsoft Word: the conversion runs on our server with LibreOffice.",
    keyword: "word to pdf",
    keywords: ["docx to pdf", "doc to pdf", "convert word to pdf online", "word document to pdf"],
    howTo: "How to convert Word to PDF",
    steps: [
      ["Upload the document", "Choose a .doc or .docx file."],
      ["Run the conversion", "This takes a few seconds, or longer for documents with many images."],
      ["Check and download", "Look through the preview, especially page breaks and tables, then download the PDF."]
    ],
    uses: [
      ["Job applications", "Send a CV that looks the same for every recruiter, whatever software they use."],
      ["Assignments and reports", "Submit in the format most portals ask for."],
      ["Quotes and invoices", "Share a document that is harder to change by accident."]
    ],
    limits: ["Files up to about 3.3 MB.", "One document per run.", "Fonts that are not installed on the server are replaced with a similar one.", "Password-protected documents cannot be converted."],
    fixes: [
      ["Text moved to another page", "A font was probably replaced. Embed fonts in Word (File, Options, Save, Embed fonts) or use a common font such as Liberation Sans or DejaVu Sans, then convert again."],
      ["The file is rejected as too large", "Compress the pictures in Word first: select a picture, then Picture Format, Compress Pictures."],
      ["Tracked changes show in the PDF", "Accept or reject the changes and delete comments in Word before you upload."]
    ],
    faqs: [
      ["Will the PDF look exactly like my Word file?", "Simple documents usually match closely. Unusual fonts, text boxes and complex tables can shift because LibreOffice lays out pages slightly differently from Word."],
      ["Can I convert an old .doc file?", "Yes. Both the older .doc format and .docx are accepted."],
      ["Do links still work in the PDF?", "Normal hyperlinks are kept and stay clickable."],
      ["Can I turn the PDF back into Word later?", "Yes, with the PDF to Word converter, but keep your original. Converting back and forth loses some formatting."],
      ["What happens to my document after conversion?", "It is written to a temporary folder for the conversion, and that folder is deleted as soon as the run finishes."]
    ],
    related: ["pdf-to-word-converter", "merge-pdf", "pdf-compressor", "excel-to-pdf-converter"]
  }),
  "pdf-to-jpg-converter": defineContent({
    title: "PDF to JPG Converter - Save a PDF Page as an Image",
    description: "Convert the first page of a PDF to a sharp 300 DPI JPG. For other pages, extract the page first with our free split tool. No watermark.",
    h1: "PDF to JPG Converter - First Page at 300 DPI",
    intro: "Turn the first page of a PDF into a JPG at 300 DPI, which is sharp enough to print. Need a different page? Extract it with Split PDF, then convert that file here.",
    keyword: "pdf to jpg",
    keywords: ["convert pdf to jpg", "pdf page to image", "pdf to jpg high quality", "pdf to jpeg 300 dpi"],
    howTo: "How to convert a PDF page to JPG",
    steps: [
      ["Upload the PDF", "Files up to about 3.3 MB are accepted."],
      ["Run the tool", "The first page is drawn as an image at 300 dots per inch."],
      ["Download the JPG", "Check that small text is readable, then save the image."]
    ],
    example: { input: "An A4 invoice (210 x 297 mm)", output: "A JPG of about 2480 x 3508 pixels", note: "At 300 DPI, page size in inches times 300 gives the pixel size." },
    uses: [
      ["Upload portals that refuse PDF", "Send a certificate or ID page as a picture."],
      ["Previews and thumbnails", "Use the cover of a report or brochure on a web page."],
      ["Slides and chat", "Paste a page into a presentation or message without an attachment."]
    ],
    limits: ["Only the first page is converted in each run.", "Resolution is fixed at 300 DPI.", "Files up to about 3.3 MB.", "Password-protected PDFs do not work."],
    fixes: [
      ["I need page 5, not page 1", "Open Split PDF, type 5, download the one-page PDF and convert it here."],
      ["The JPG is too large for my form", "Run it through Compress Image to KB and set the limit the form asks for."],
      ["The image looks blurry", "The PDF is probably a low-resolution scan. Converting at 300 DPI cannot add detail that the scan does not have."]
    ],
    faqs: [
      ["Can I convert every page of a PDF to JPG?", "Not in one run. This tool returns page 1. Extract each page you need with Split PDF and convert them one at a time."],
      ["What does 300 DPI mean here?", "Each inch of the page becomes 300 pixels. It is the usual standard for print, and more than enough for screens."],
      ["Can I copy text from the JPG?", "No. The page becomes a picture. Use PDF to Word if you need the text."],
      ["Should I choose JPG or PNG for a document page?", "JPG files are smaller. For line drawings where every edge matters you can convert the result to PNG, though that does not add quality."],
      ["Is the colour the same as in the PDF?", "It is normally very close. PDFs made for professional printing (CMYK) can look slightly different because JPG for screens uses RGB."]
    ],
    related: ["split-pdf", "compress-image-to-kb", "jpg-to-pdf-converter", "pdf-to-word-converter"]
  }),
  "jpg-to-pdf-converter": defineContent({
    title: "JPG to PDF Converter - Combine Images into One PDF",
    description: "Convert JPG, PNG or WebP images to PDF. Select several photos to get one PDF with a page per image. No watermark and no account needed.",
    h1: "JPG to PDF Converter - Images to One PDF",
    intro: "Select one image or several and get a single PDF with one image per page. It works for phone photos of documents, scans, receipts and artwork.",
    keyword: "jpg to pdf",
    keywords: ["image to pdf", "convert jpg to pdf", "photos to pdf", "png to pdf", "combine images into pdf"],
    howTo: "How to convert JPG to PDF",
    steps: [
      ["Select the images", "Choose all the images at once. You can mix JPG, PNG and WebP."],
      ["Run the tool", "Each image becomes one page."],
      ["Check the order and download", "Scroll through the preview before you save the PDF."]
    ],
    example: { input: "id-front.jpg, id-back.jpg", output: "One PDF with 2 pages: id-front, then id-back" },
    uses: [
      ["ID and certificates", "Put the front and back of a document into one file for an application."],
      ["Receipts", "Combine photos of receipts into one expense claim."],
      ["Homework", "Turn photos of handwritten pages into a single file to submit."]
    ],
    limits: ["Each image can be up to 50 MB.", "Pages take the size of each image. They are not forced to A4 or Letter.", "The text in photos is not recognised, so the PDF is not searchable."],
    fixes: [
      ["Pages are in the wrong order", "Your device decides the order of selected files, usually by name. Rename them 1, 2, 3 and select them again."],
      ["A photo is sideways", "Rotate it in your phone's gallery and save it before converting."],
      ["The PDF is too large to upload", "Shrink the photos first with the image compressor, or run the PDF through the PDF compressor."]
    ],
    faqs: [
      ["How do I put several photos in one PDF?", "Select all of them in the same file dialog, or drag them in together. Each becomes a page."],
      ["Does converting JPG to PDF reduce quality?", "No. JPG and PNG images are placed in the PDF without recompression. WebP images are first converted to high-quality JPG."],
      ["Can I make the pages A4?", "Not here. When you print, choose \"Fit to page\" and the images are scaled to A4 or Letter."],
      ["Can I add images to an existing PDF?", "Convert the images first, then join both files with Merge PDF."],
      ["Are my images uploaded?", "Small batches are sent to our server and processed in memory. When the images are larger than about 2.4 MB in total, the PDF is built in your browser."]
    ],
    related: ["merge-pdf", "pdf-compressor", "compress-image-to-kb", "split-pdf"]
  }),
  "online-pdf-editor": defineContent({
    title: "Free Online PDF Editor - Edit PDF Text, No Sign-Up",
    description: "Edit PDF files online for free: change existing text, add text and images, sign, highlight and delete pages. No sign-up, no upload and no watermark.",
    h1: "Free Online PDF Editor - Edit Text, Sign and Highlight",
    intro: "Open a PDF, click any line of text and type over it. You can also add new text, draw a signature, place an image, highlight, white out and delete pages. The original page layout stays as it is, and your file is not uploaded.",
    keyword: "online pdf editor",
    keywords: ["pdf editor online free", "free pdf editor online", "online pdf text editor", "edit pdf pages online free", "change text in pdf", "sign pdf online"],
    howTo: "How to edit a PDF online",
    steps: [
      ["Open the PDF", "Choose a file. Its pages appear below the upload box."],
      ["Make your changes", "Click a line of text to change it, or pick Add text, Draw / sign, Highlight, White out or Image from the toolbar. Undo takes back any step."],
      ["Download", "Press Download PDF. Pages you did not touch stay exactly as they were."]
    ],
    uses: [
      ["Fix a typo", "Correct a name, date or price when the original document is gone."],
      ["Fill in and sign a form", "Type on the lines of a form, then draw your signature or place a picture of it."],
      ["Mark up a document", "Highlight passages, cover old notes and remove pages you do not need."]
    ],
    limits: ["PDFs up to 50 MB. Very long files need more memory on phones.", "Changed text uses Helvetica, Times or Courier, whichever is closest to the original font.", "Text is edited one line at a time and does not flow into the next line.", "Replaced and whited-out content is covered, not erased, so do not use the editor to hide confidential details.", "Password-protected PDFs cannot be edited."],
    fixes: [
      ["I cannot click the text", "The page is probably a scan, or the text runs sideways. Cover it with White out and type over it with Add text."],
      ["The new text is too wide", "Select it and lower the font size in the toolbar, or drag it with the small handle."],
      ["The font looks different", "PDFs often contain only part of a font, so new text uses a standard one. Try another font, Bold or a slightly different size."]
    ],
    faqs: [
      ["Is this PDF editor really free?", "Yes. Every editing tool on this page is free, you do not need an account, and no watermark is added to the PDF you download."],
      ["Is my PDF uploaded?", "No. The file is opened, edited and saved in your browser."],
      ["Can I change text that is already in the PDF?", "Yes. Click a line of text and type over it. This works when the PDF contains real text, not a scanned picture of a page."],
      ["Can I edit a scanned PDF?", "You can add text, white out, highlight and sign on a scan. The scanned words are part of a picture, so they cannot be clicked and retyped."],
      ["Can I sign a PDF here?", "Yes, you can draw a signature or add a picture of one. This is a visible signature, not a certificate-based digital signature."],
      ["Can I type in Hindi or other languages?", "Yes. Scripts that the standard PDF fonts do not contain are saved as sharp pictures of the text, so they look right but cannot be searched or copied."],
      ["Does White out delete the text underneath?", "No. It covers the text, which can still be copied out of the file. Use dedicated redaction software for confidential details."],
      ["Can I delete pages?", "Yes, with Delete page above each page. To save pages as separate files, use Split PDF."]
    ],
    related: ["split-pdf", "merge-pdf", "pdf-to-word-converter", "pdf-compressor"]
  }),
  "excel-to-pdf-converter": defineContent({
    title: "Excel to PDF Converter - Convert XLS & XLSX to PDF",
    description: "Convert Excel spreadsheets to PDF online. Upload XLS or XLSX up to about 3.3 MB, and see how to stop wide tables splitting across pages.",
    h1: "Excel to PDF Converter for XLS and XLSX",
    intro: "Turn a spreadsheet into a PDF that anyone can open and print. The converter follows the page setup saved in your file, so a minute of preparation in Excel gives a much better result.",
    keyword: "excel to pdf",
    keywords: ["xlsx to pdf", "xls to pdf", "convert spreadsheet to pdf", "excel sheet to pdf one page"],
    howTo: "How to convert Excel to PDF",
    steps: [
      ["Set up the page in Excel", "On the Page Layout tab choose Landscape for wide tables and set Width to 1 page."],
      ["Upload the file", "Choose the saved .xls or .xlsx file and run the tool."],
      ["Check every page", "Look for columns that moved to a separate page, then download."]
    ],
    uses: [
      ["Reports", "Share figures with people who should not edit them."],
      ["Invoices and price lists", "Send a fixed document made from a spreadsheet template."],
      ["Printing", "Print from a phone or a computer that does not have Excel."]
    ],
    limits: ["Files up to about 3.3 MB.", "Formulas become their last values.", "All visible sheets with content are included.", "Macros do not run, and some Excel-only chart types may look different."],
    fixes: [
      ["Columns are cut off onto a second page", "Set the sheet to fit one page wide in Excel (Page Layout, Scale to Fit, Width: 1 page), save and convert again."],
      ["Cells show ###", "The column is too narrow for the number. Widen it in Excel and save."],
      ["Unwanted sheets appear", "Hide or delete them, or set a print area on the sheet you need, before you upload."]
    ],
    faqs: [
      ["How do I fit an Excel sheet on one PDF page?", "In Excel, open Page Layout, set Width and Height to 1 page under Scale to Fit, save the file and convert it. Very long tables become hard to read, so set only the width for those."],
      ["Are formulas kept in the PDF?", "No. A PDF shows the calculated values. Keep the spreadsheet if you need the formulas."],
      ["Can I convert only one sheet?", "Save a copy of the workbook that contains only that sheet, then upload the copy."],
      ["Can I convert a CSV file?", "Open the CSV in Excel or Google Sheets, save it as XLSX and upload that file."],
      ["Do gridlines appear?", "Only if the file is set to print them. In Excel, tick Print under Gridlines on the Page Layout tab."]
    ],
    related: ["word-to-pdf-converter", "powerpoint-to-pdf-converter", "merge-pdf", "json-to-csv-converter"]
  }),
  "powerpoint-to-pdf-converter": defineContent({
    title: "PowerPoint to PDF Converter - PPT & PPTX to PDF",
    description: "Convert PowerPoint slides to PDF online, one slide per page. Upload PPT or PPTX up to about 3.3 MB and share it without needing PowerPoint.",
    h1: "PowerPoint to PDF Converter for PPT and PPTX",
    intro: "Get a PDF with one slide per page, ready to email, print or upload. The person who receives it does not need PowerPoint or your fonts.",
    keyword: "powerpoint to pdf",
    keywords: ["pptx to pdf", "ppt to pdf", "convert slides to pdf", "presentation to pdf"],
    howTo: "How to convert PowerPoint to PDF",
    steps: [
      ["Upload the presentation", "Choose a .ppt or .pptx file."],
      ["Run the conversion", "Each slide becomes a page in the PDF."],
      ["Review and download", "Check slides that use special fonts or layered animations."]
    ],
    uses: [
      ["Handouts", "Give an audience the slides in a format every device opens."],
      ["Course uploads", "Submit slides to a learning portal that accepts PDF."],
      ["Client review", "Share a version that cannot be edited by accident."]
    ],
    limits: ["Files up to about 3.3 MB. Large pictures and videos are the usual reason a deck is bigger.", "Animations, transitions, audio and video are not included.", "Speaker notes are not exported."],
    fixes: [
      ["Objects overlap on a slide", "Animated elements are all shown at once. Split that slide into separate slides before converting."],
      ["Fonts look different", "The font is not available on the server. In PowerPoint, turn on File, Options, Save, Embed fonts in the file."],
      ["The file is too large", "Use Picture Format, Compress Pictures in PowerPoint and remove embedded videos."]
    ],
    faqs: [
      ["Are animations kept?", "No. A PDF page is static, so every element of a slide appears in its final position."],
      ["Can I include speaker notes?", "Not with this tool. In PowerPoint, print to PDF and choose Notes Pages as the layout."],
      ["Can I put several slides on one page?", "The PDF has one slide per page. Your PDF viewer's print dialog can print 2, 4 or 6 pages per sheet."],
      ["Can I convert Google Slides?", "Yes. In Google Slides, choose File, Download, Microsoft PowerPoint, then upload that file. Google Slides can also export PDF directly."],
      ["Do links in slides still work?", "Web links normally stay clickable. Links that start an animation or macro do not."]
    ],
    related: ["pdf-compressor", "merge-pdf", "word-to-pdf-converter", "excel-to-pdf-converter"]
  })
};
