import { defineContent, type ToolSeo } from "./define";

export const imageContent: Record<string, ToolSeo> = {
  "compress-image-to-kb": defineContent({
    title: "Compress Image to 20KB, 50KB, 100KB or Any Size",
    description: "Set a KB limit and get a JPG that fits under it. Compress photos and signatures to 20 KB, 50 KB, 100 KB or any size, all in your browser.",
    h1: "Compress an Image to an Exact KB Limit",
    intro: "Type the limit your form gives you, such as 20, 50 or 100 KB. The tool finds the best quality that fits under it, and only makes the picture smaller when lowering the quality is not enough.",
    keyword: "compress image to kb",
    keywords: ["compress image to 20kb", "compress image to 50kb", "compress image to 100kb", "reduce photo size in kb", "jpg size reducer in kb"],
    howTo: "How to compress an image to a KB limit",
    steps: [
      ["Upload the image", "JPG, PNG and WebP files up to 50 MB work. The image is not uploaded to a server."],
      ["Type the limit in KB", "Use the maximum from the form. If it says 20-50 KB, enter 50."],
      ["Check the size and download", "The final size and pixel dimensions are shown with the result."]
    ],
    example: { input: "photo.jpg, 4000 x 3000 px, 3.8 MB\nMaximum size: 50 KB", output: "A JPG just under 50 KB, with smaller pixel dimensions", note: "A 12-megapixel photo cannot fit in 50 KB at full size, so its width and height are reduced in steps until it does." },
    uses: [
      ["Application forms", "Meet the upload limit for exam, job, visa or college portals."],
      ["Signatures", "Bring a photographed signature under 20 KB."],
      ["Email and slow connections", "Send photos that open quickly."]
    ],
    limits: ["Output is always JPG.", "Transparent areas become white.", "The limit can be 5 to 10,000 KB.", "1 KB is counted as 1,000 bytes, so the file also fits where 1 KB means 1,024 bytes."],
    fixes: [
      ["The photo looks blurry", "The limit is very low for the size of the picture. Crop away the background first so the available KB go to the face or signature."],
      ["The form says the file is too small", "Some forms have a minimum too. Enter a limit closer to the maximum, or use the Photo and Signature Resizer, which has a minimum KB setting."],
      ["The form asks for exact pixels as well", "Use the Photo and Signature Resizer. It sets dimensions and KB limits together."]
    ],
    faqs: [
      ["How do I compress a photo to 20 KB?", "Upload it, type 20 and run the tool. For a clear result, crop the picture to the part that matters before you compress it."],
      ["Will the result be exactly 50 KB?", "It will be at or just under 50 KB. Portals set a maximum, so slightly under is what you want."],
      ["Does it lower the quality or the dimensions?", "Quality first. Pixel dimensions are reduced only when the lowest acceptable quality is still too large."],
      ["Can I increase an image to 100 KB?", "Not here: this tool only makes files smaller. The Photo and Signature Resizer can bring a file up to a minimum size."],
      ["Can I compress a PNG and keep it as PNG?", "No. PNG has no quality setting, so hitting a KB limit reliably needs JPG. Most forms ask for JPG anyway."],
      ["Are my photos uploaded?", "No. Compression runs in your browser, which matters for ID photos and signatures."]
    ],
    related: ["photo-signature-resizer", "image-cropper", "image-compressor", "png-to-jpg-converter"]
  }),
  "photo-signature-resizer": defineContent({
    title: "Photo & Signature Resizer - cm, Pixels, DPI and KB",
    description: "Resize a photo or signature for online forms in pixels, cm, mm or inches. Set the DPI and a minimum and maximum KB. Runs in your browser.",
    h1: "Photo and Signature Resizer for Online Forms",
    intro: "Forms often ask for something like \"3.5 x 4.5 cm, 20-50 KB\". Enter those numbers and get a JPG that matches all of them. Your photo and signature stay on your device.",
    keyword: "photo and signature resizer",
    keywords: ["resize photo in cm", "signature resizer", "passport size photo resizer", "resize image for online form", "photo resize in mm with dpi"],
    howTo: "How to resize a photo or signature for a form",
    steps: [
      ["Upload the picture", "Use a straight, well-lit photo. For a signature, use dark ink on white paper."],
      ["Copy the numbers from the form", "Enter width, height and unit. Add DPI and the KB limits if the form gives them."],
      ["Choose crop or border, then run", "Crop fills the frame and trims the edges. Border keeps the whole picture and adds white."]
    ],
    example: { input: "Width 3.5, height 4.5, unit cm, DPI 300", output: "A JPG of 413 x 531 pixels, marked as 300 DPI", note: "Pixels = centimetres / 2.54 x DPI." },
    uses: [
      ["Exam and job portals", "Meet pixel, cm and KB rules in one step."],
      ["Passport and visa photos", "Set the print size, for example 35 x 45 mm for the UK and many other countries, or 2 x 2 inches for the USA."],
      ["Signatures", "Turn a photo of your signature into a small, wide image."]
    ],
    limits: ["Output is JPG, from 10 to 5,000 pixels on each side.", "The crop is taken from the centre. Use the Image Cropper first if your face is off-centre.", "It changes size only. It does not check pose, background or other photo rules.", "Always follow the current notice from the organisation, because limits change."],
    fixes: [
      ["The head is cut off", "The picture has a different shape from the form's frame. Choose \"add white border\", or crop it to the right area first."],
      ["\"Does not fit in ... KB\"", "The dimensions are too large for that limit. Raise the KB limit or lower the DPI, if the form allows it."],
      ["The file is below the minimum KB", "Enter the form's minimum in the minimum box. Blank data is added to the file until it is large enough. The picture itself does not change."]
    ],
    faqs: [
      ["How many pixels is a 3.5 x 4.5 cm photo?", "413 x 531 pixels at 300 DPI, or 276 x 354 pixels at 200 DPI."],
      ["What size is a US visa photo?", "The US State Department asks for a square digital photo between 600 x 600 and 1200 x 1200 pixels. Check travel.state.gov for the current rules, including the file size limit."],
      ["What does DPI change if the pixels stay the same?", "Only the print size. In pixel mode, DPI is a label in the file. In cm, mm or inch mode it decides how many pixels you get."],
      ["How do I make a signature 10 to 20 KB?", "Crop out the blank paper, set the size the form asks for, then enter 10 as the minimum and 20 as the maximum."],
      ["Does it remove or change the background?", "No. Use the background remover for that, and check first that the organisation accepts edited photos."],
      ["Is my signature sent to a server?", "No. The image is processed in your browser and is not uploaded."]
    ],
    related: ["compress-image-to-kb", "image-cropper", "image-background-remover", "jpg-to-pdf-converter"]
  }),
  "webp-to-jpg-converter": defineContent({
    title: "WebP to JPG Converter - Also WebP to PNG, Free",
    description: "Convert WebP images to JPG or PNG in your browser. Choose the JPG quality or keep transparency with PNG. Your images are not uploaded.",
    h1: "WebP to JPG Converter (or WebP to PNG)",
    intro: "Images saved from websites are often WebP files that older programs and upload forms refuse. Convert them to JPG for photos, or PNG when you need to keep a transparent background.",
    keyword: "webp to jpg",
    keywords: ["webp to png", "convert webp to jpg", "webp to jpeg", "open webp file"],
    howTo: "How to convert WebP to JPG",
    steps: [
      ["Upload the WebP file", "It opens in your browser and is not sent to a server."],
      ["Choose JPG or PNG", "JPG is the default. Pick PNG for logos and transparent images."],
      ["Convert and download", "The new format and file size are shown with the result."]
    ],
    uses: [
      ["Older software", "Open pictures in programs that do not read WebP."],
      ["Upload forms", "Many portals and marketplaces list only JPG and PNG."],
      ["Documents", "Insert saved web images into files that others will open in older Office versions."]
    ],
    limits: ["One image per run, up to 50 MB.", "Animated WebP files give a still image of one frame.", "JPG has no transparency, so transparent areas become white."],
    fixes: [
      ["The file picker does not show my image", "Check the file extension. Some sites serve AVIF images, which this tool does not list."],
      ["The JPG is larger than the WebP", "That is normal. WebP compresses better. Lower the JPG quality to about 80 to reduce the size."],
      ["The transparent background turned white", "Choose PNG instead of JPG."]
    ],
    faqs: [
      ["Why are images saved as WebP?", "Websites use WebP because the files are smaller than JPG at a similar quality. Your browser saves whatever format the site sent."],
      ["Should I convert WebP to JPG or PNG?", "Use JPG for photos. Use PNG for logos, screenshots and anything with a transparent background."],
      ["Do I lose quality?", "PNG keeps every pixel of the WebP. JPG loses a little, which is hard to see at quality 90 or above."],
      ["Can I just rename .webp to .jpg?", "No. Renaming does not change the format inside the file. Some viewers cope with it, but many upload forms will reject it."],
      ["Does it work on a phone?", "Yes, in current versions of Chrome, Safari, Edge and Firefox."]
    ],
    related: ["png-to-jpg-converter", "jpg-to-png-converter", "image-compressor", "compress-image-to-kb"]
  }),
  "image-compressor": defineContent({
    title: "Compress JPG, PNG & WebP Online Free - Image Compressor",
    description: "Reduce JPG, PNG and WebP file size online for free. Choose a quality from 30 to 95, compare the preview and download a smaller JPG. No sign-up.",
    h1: "Image Compressor - Reduce JPG, PNG and WebP Size Online",
    intro: "Make an image file smaller while its width and height stay the same. Choose a quality from 30 to 95. The result is a JPG, which every website, app and form accepts.",
    keyword: "image compressor",
    keywords: ["reduce jpg online", "compress jpg online", "compress image online", "image compressor free online", "compress png", "webp compressor"],
    howTo: "How to compress an image",
    steps: [
      ["Upload an image", "JPG, PNG and WebP are accepted, up to 50 MB."],
      ["Set the quality", "Leave it empty for 70. Use 80-85 for photos you want to look their best, or 50-60 for the smallest useful files."],
      ["Compare and download", "Check faces, text and sharp edges in the preview before you save."]
    ],
    uses: [
      ["Faster web pages", "Large images are a common reason for a slow page. Compress them before you upload."],
      ["Email attachments", "Send several photos without reaching the size limit."],
      ["Online shops", "Keep product photos quick to load on mobile."]
    ],
    limits: ["Output is always JPG, also for PNG and WebP uploads.", "Transparent areas become white.", "Dimensions do not change. Use the Image Resizer for that.", "One image per run."],
    fixes: [
      ["The file hardly got smaller", "It was already compressed. Resize it: a 4000 px photo shown at 1200 px on a page wastes most of its size."],
      ["Text looks fuzzy", "JPG blurs sharp edges at low quality. Use 90 or more for screenshots, or keep them as PNG."],
      ["I need an exact size such as 50 KB", "Use Compress Image to KB, which searches for the right quality for you."]
    ],
    faqs: [
      ["How do I compress a JPG file for free?", "Upload the JPG, leave the quality empty for 70 and run the tool. If the file is still too large, start again from the original with a value of 50 to 60."],
      ["What quality should I use for a website?", "75 to 85 suits most photos. Below 60, smooth areas such as sky start to show blocks."],
      ["Why did my PNG become a JPG?", "JPG gives much smaller photo files. If your image is a logo or needs transparency, keep the PNG."],
      ["What is the difference between compressing and resizing?", "Compressing stores the same pixels with less detail. Resizing reduces the number of pixels. For large photos, doing both saves the most."],
      ["Does compressing twice make it even smaller?", "A little, but quality drops each time. Go back to the original and choose a lower quality instead."],
      ["Is location data removed from my photo?", "Yes. The image is saved again without its original metadata, which includes GPS location and camera details."]
    ],
    related: ["compress-image-to-kb", "image-resizer", "webp-to-jpg-converter", "png-to-jpg-converter"]
  }),
  "image-resizer": defineContent({
    title: "Image Resizer - Resize JPG, PNG & WebP in Pixels",
    description: "Resize an image to a maximum width and height in pixels. The proportions stay the same, so nothing looks stretched. JPG, PNG and WebP.",
    h1: "Image Resizer - Change Image Dimensions in Pixels",
    intro: "Set a maximum width and height and the image is scaled down to fit inside that box. Proportions are kept, so faces and logos are never stretched, and the format stays the same.",
    keyword: "image resizer",
    keywords: ["resize image", "resize image in pixels", "resize jpg", "resize png", "reduce image dimensions"],
    howTo: "How to resize an image",
    steps: [
      ["Upload the image", "JPG, PNG and WebP are accepted."],
      ["Enter a maximum width and height", "To control only the width, enter a large number such as 5000 for the height."],
      ["Run and download", "The new pixel dimensions are shown with the result."]
    ],
    example: { input: "4000 x 3000 px photo\nMaximum width 800, maximum height 800", output: "800 x 600 px image", note: "The longer side reaches the limit and the other side follows in proportion." },
    uses: [
      ["Websites", "Match the width your theme displays, often 1200 to 1600 px for full-width images."],
      ["Profile pictures", "Bring a large photo down before you upload it."],
      ["Presentations", "Keep slide decks small by resizing photos first."]
    ],
    limits: ["Images are only made smaller, never enlarged.", "The result fits inside your box. It is not forced to the exact width and height.", "One image per run."],
    fixes: [
      ["The result is not exactly the size I typed", "The original has a different shape from your box. For an exact size with cropping or a border, use the Photo and Signature Resizer."],
      ["Nothing changed", "The image is already smaller than the limits you entered."],
      ["I need the size in cm or KB", "The Photo and Signature Resizer takes cm, mm, inches, DPI and KB limits."]
    ],
    faqs: [
      ["Does resizing reduce quality?", "Making an image smaller keeps it sharp at its new size. Detail is lost if you later enlarge the small version, so keep the original."],
      ["How do I resize an image to 1920 x 1080?", "Enter both numbers. A 16:9 photo becomes exactly 1920 x 1080. Other shapes fit inside that box, for example 1440 x 1080 for a 4:3 photo."],
      ["Can I make a small image larger?", "No. Enlarging only stretches the existing pixels, which looks soft."],
      ["Does resizing lower the file size too?", "Yes. Halving the width and height leaves a quarter of the pixels, so the file is usually much smaller."],
      ["Is transparency kept?", "Yes, for PNG and WebP files."]
    ],
    related: ["photo-signature-resizer", "image-cropper", "image-compressor", "compress-image-to-kb"]
  }),
  "image-cropper": defineContent({
    title: "Image Cropper - Crop a Photo Online by Dragging",
    description: "Crop a JPG, PNG or WebP image online. Drag a box over the part you want to keep, see its pixel size, and download the cropped image.",
    h1: "Image Cropper - Drag to Crop a Photo",
    intro: "Draw a box over the part of the picture you want and download just that area. The selection is shown in real image pixels, so you can see how large the result will be.",
    keyword: "crop image online",
    keywords: ["image cropper", "crop photo", "crop png", "cut image online"],
    howTo: "How to crop an image",
    steps: [
      ["Upload the image", "It appears below the upload box."],
      ["Drag over the area to keep", "Use a mouse, pen or finger. Drag again to start over."],
      ["Run and download", "The selected area is saved in the original format."]
    ],
    uses: [
      ["Signatures", "Cut away the empty paper around a signature before resizing it."],
      ["Portraits", "Centre a face for a profile or application photo."],
      ["Screenshots", "Keep the relevant part and remove private information around it."]
    ],
    limits: ["Rectangular selections only.", "There is no fixed-ratio option. Watch the width and height shown under the image.", "Without a selection, a 300 x 300 px area from the top left is used."],
    fixes: [
      ["I got a small square from the corner", "No area was selected. Drag a box on the picture before you run the tool."],
      ["The selection is slightly off", "Zoom in with your browser for a larger preview, then drag again."],
      ["I need an exact final size", "Crop here first, then set the size in the Photo and Signature Resizer."]
    ],
    faqs: [
      ["Does cropping reduce quality?", "The pixels you keep stay as they were in PNG files. JPG and WebP files are saved again at high quality, so any change is very hard to see."],
      ["Can I crop on my phone?", "Yes. Drag with one finger on the picture to draw the box."],
      ["How do I crop to a square?", "Drag until the width and height under the image are about equal. For an exact square, finish in the Photo and Signature Resizer."],
      ["Can I crop to a circle?", "No, only rectangles. Most sites that show round profile pictures expect a square upload and round it themselves."],
      ["Is the hidden part really gone?", "Yes. The download contains only the selected area, so the removed part cannot be recovered from it."]
    ],
    related: ["photo-signature-resizer", "image-resizer", "compress-image-to-kb", "image-background-remover"]
  }),
  "image-color-picker": defineContent({
    title: "Image Color Picker - Get HEX & RGB from a Picture",
    description: "Upload an image and click any point to read its colour as HEX, RGB and HSL. Useful for matching logos, designs and product photos.",
    h1: "Image Color Picker - Find a Colour in a Picture",
    intro: "Click anywhere on an image to see the exact colour of that pixel in HEX, RGB and HSL, along with its transparency.",
    keyword: "image color picker",
    keywords: ["get color from image", "hex color from image", "pick color from picture", "rgb from image"],
    howTo: "How to pick a colour from an image",
    steps: [
      ["Upload the image", "JPG, PNG and WebP are accepted."],
      ["Click the colour", "The values appear straight away under the picture."],
      ["Copy the values", "Run the tool to get a text version you can copy or download."]
    ],
    example: { input: "Click on a teal button", output: "HEX: #0F766E\nRGB: 15, 118, 110\nHSL: 175, 77%, 26%\nAlpha: 1.00" },
    uses: [
      ["Match a brand colour", "Read the HEX code from a logo when you do not have the style guide."],
      ["Web design", "Take accent colours from a hero photo."],
      ["Paint and crafts", "Get a digital reference for a colour in a photo."]
    ],
    limits: ["Reads one pixel at a time, not the average of an area.", "Does not extract a full palette automatically."],
    fixes: [
      ["Two clicks on the same area give different codes", "JPG compression varies neighbouring pixels slightly. Click the middle of a flat area, or use a PNG."],
      ["The colour looks different from the real object", "Lighting and camera settings change colours in photos. Treat the value as the colour of the photo, not of the object."],
      ["It is hard to hit a thin line", "Zoom in with your browser or crop the image first."]
    ],
    faqs: [
      ["How do I get the HEX code of a logo?", "Upload the logo and click on a solid area away from the edges. The HEX value appears below the image."],
      ["What is the difference between HEX, RGB and HSL?", "They describe the same colour. HEX and RGB give red, green and blue amounts. HSL gives hue, saturation and lightness, which is easier to adjust by hand."],
      ["What does alpha 0.00 mean?", "The pixel is fully transparent, so its colour is not visible."],
      ["Can I get CMYK or Pantone values?", "No. Those depend on the printer and ink, so use a colour book or design software for print work."],
      ["How do I build a palette from the colour?", "Copy the HEX value into the Color Palette Generator or the Color Picker Tool."]
    ],
    related: ["color-picker-tool", "color-palette-generator", "image-cropper", "favicon-generator"]
  }),
  "favicon-generator": defineContent({
    title: "Favicon Generator - Create a PNG Favicon from a Logo",
    description: "Make a square PNG favicon from a logo or photo in any size from 16 to 256 px. Includes the HTML to add it and the sizes you need.",
    h1: "Favicon Generator - Logo to PNG Favicon",
    intro: "Upload a logo and get a square PNG icon in the size you choose, from 16 to 256 pixels. Modern browsers accept PNG favicons, so you no longer need an .ico file for most sites.",
    keyword: "favicon generator",
    keywords: ["png favicon", "create favicon from image", "logo to favicon", "favicon 32x32"],
    howTo: "How to create a favicon",
    steps: [
      ["Upload a simple logo", "A symbol works better than a full wordmark, which is unreadable at 16 pixels."],
      ["Choose a size", "Start with 48. Leave it empty for 64."],
      ["Download and add it to your site", "Save it as favicon.png and link it in the head of your page."]
    ],
    example: { input: "logo.png, 1200 x 800 px, size 48", output: "A 48 x 48 px PNG cut from the centre of the logo\n\n<link rel=\"icon\" type=\"image/png\" sizes=\"48x48\" href=\"/favicon.png\">" },
    uses: [
      ["New websites", "Replace the default icon of your framework or theme."],
      ["Browser tabs and bookmarks", "Help visitors find your tab."],
      ["Google results", "Google shows a site icon next to results and asks for a square of at least 48 px."]
    ],
    limits: ["One size per run.", "Output is PNG, not ICO.", "Wide or tall images are cropped to the centre square."],
    fixes: [
      ["The sides of my logo are missing", "The image is not square. Add empty space to make it square first, for example with \"add white border\" in the Photo and Signature Resizer."],
      ["The old icon still shows", "Browsers cache favicons for a long time. Open the icon URL directly and refresh it, or change the file name."],
      ["The icon looks blurry", "Upload a larger original. Small images are stretched to reach the size you chose."]
    ],
    faqs: [
      ["What size should a favicon be?", "48 x 48 or a multiple of it suits browsers and Google. Add 180 x 180 for the Apple touch icon, and 192 x 192 for Android."],
      ["Do I still need favicon.ico?", "Only for very old browsers and some tools that request /favicon.ico directly. A PNG with a link tag covers current browsers."],
      ["Can the favicon be transparent?", "Yes. Transparent areas in a PNG logo stay transparent. Check it on both light and dark browser themes."],
      ["Where do I put the file?", "Place it in your site's public or root folder and add the link tag to the head of every page."],
      ["Why does Google not show my new favicon?", "Google updates icons when it crawls your home page again, which can take days or weeks."]
    ],
    related: ["image-resizer", "image-background-remover", "meta-tag-generator", "image-to-base64-converter"]
  }),
  "image-to-base64-converter": defineContent({
    title: "Image to Base64 Converter - Encode JPG, PNG, SVG",
    description: "Convert an image to a Base64 string for HTML, CSS, JSON or email. See the data URI format and when embedding images is a bad idea.",
    h1: "Image to Base64 Converter",
    intro: "Turn an image into Base64 text that you can place inside HTML, CSS or JSON. The output is the plain Base64 string, without the data: prefix.",
    keyword: "image to base64",
    keywords: ["convert image to base64", "png to base64", "jpg to base64", "base64 image encoder", "svg to base64"],
    howTo: "How to convert an image to Base64",
    steps: [
      ["Upload the image", "JPG, PNG, WebP, GIF and SVG are accepted."],
      ["Run the tool", "The Base64 text appears in the result box."],
      ["Copy and add the prefix", "For HTML and CSS, put data:image/png;base64, in front, with the type of your image."]
    ],
    example: { input: "icon.png", output: "iVBORw0KGgoAAAANSUhEUgAA...\n\nUse in HTML:\n<img src=\"data:image/png;base64,iVBORw0KGgo...\" alt=\"Icon\">" },
    uses: [
      ["Small icons in CSS", "Avoid a separate request for a tiny image."],
      ["APIs", "Send an image inside a JSON body."],
      ["Single-file HTML", "Create a page or report that needs no extra files."]
    ],
    limits: ["Base64 text is about 33% larger than the image file.", "One image per run.", "The data: prefix is not included."],
    fixes: [
      ["The image does not display", "Check that the prefix matches the real type: image/jpeg for JPG, image/png for PNG, image/svg+xml for SVG."],
      ["The string is cut off in my editor", "Very long lines can be truncated when pasted. Use the Download button and copy from the file."],
      ["The API rejects the string", "Some APIs want only the Base64 text and others the full data URI. Check their example."]
    ],
    faqs: [
      ["When should I embed an image as Base64?", "For very small images, roughly under 5 KB. Larger images are better as files, because browsers can cache and load them separately."],
      ["Why is the Base64 text larger than my image?", "Base64 uses 4 characters for every 3 bytes, which adds about a third."],
      ["Is Base64 a form of encryption?", "No. Anyone can decode it. Do not use it to hide an image."],
      ["Does encoding change the image quality?", "No. Decoding gives back the same file, byte for byte."],
      ["How can I tell the type from a Base64 string?", "The first characters show it: iVBORw0KGgo is PNG, /9j/ is JPG, UklGR is WebP and R0lGOD is GIF."]
    ],
    related: ["base64-to-image-converter", "base64-encoder-decoder", "image-compressor", "favicon-generator"]
  }),
  "base64-to-image-converter": defineContent({
    title: "Base64 to Image Converter - Decode & Download",
    description: "Paste a Base64 string to see and download the image inside it. Works with or without the data:image prefix, for PNG, JPG and WebP.",
    h1: "Base64 to Image Converter",
    intro: "Paste Base64 text from an API response, a database or an HTML file and see the picture it contains. Strings with or without the data:image prefix both work.",
    keyword: "base64 to image",
    keywords: ["base64 to png", "base64 to jpg", "decode base64 image", "base64 image viewer"],
    howTo: "How to convert Base64 to an image",
    steps: [
      ["Paste the Base64 text", "Include everything between the quotes, but not the quotes."],
      ["Choose the image type", "PNG is used if you do not choose. Pick the type the string really contains."],
      ["Preview and download", "If the picture appears, the string is complete."]
    ],
    uses: [
      ["Debug an API", "Check that an image field contains the picture you expect."],
      ["Recover embedded images", "Save a picture stored inside HTML, CSS or an email."],
      ["Check test data", "View images stored as text in a database."]
    ],
    limits: ["The type you choose sets the label and file extension. It does not convert between formats.", "Text up to roughly 3 MB is decoded on the server. Longer text is decoded in your browser."],
    fixes: [
      ["A broken image icon appears", "The string is incomplete or is not an image. Copy it again from the source, including any = at the end."],
      ["The download opens in some programs only", "The chosen type does not match the data. Strings that start with /9j/ are JPG, iVBORw0KGgo is PNG and UklGR is WebP."],
      ["The text contains \\n or %2B", "It was escaped by JSON or a URL. Unescape it first, for example with the URL decoder."]
    ],
    faqs: [
      ["Do I need to remove data:image/png;base64, first?", "No. The prefix is removed automatically if it is there."],
      ["How do I know if a string is PNG or JPG?", "Look at the start: iVBORw0KGgo means PNG and /9j/ means JPG."],
      ["Can I convert a Base64 PDF?", "Not with this tool. PDF strings usually start with JVBERi0 and need a PDF decoder."],
      ["Why does the string end with = signs?", "They pad the text to a multiple of four characters. Many decoders accept strings without them."],
      ["Is it safe to paste Base64 from an unknown source?", "The preview shows it as an image only, so scripts do not run. Still, be careful with files you download from sources you do not trust."]
    ],
    related: ["image-to-base64-converter", "base64-encoder-decoder", "url-decoder", "json-formatter"]
  })
};
