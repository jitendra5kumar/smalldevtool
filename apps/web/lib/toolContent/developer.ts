import { defineContent, type ToolSeo } from "./define";

export const developerContent: Record<string, ToolSeo> = {
  "json-to-csv-converter": defineContent({
    title: "JSON to CSV Converter - Open JSON in Excel or Sheets",
    description: "Convert a JSON array to CSV in your browser. Nested objects become columns such as address.city. Choose comma, semicolon or tab.",
    h1: "JSON to CSV Converter",
    intro: "Paste JSON from an API or export and get a CSV file with one row per record. Nested objects are flattened into columns with dotted names, and your data stays in the browser.",
    keyword: "json to csv",
    keywords: ["convert json to csv", "json to excel", "nested json to csv", "json array to csv online"],
    howTo: "How to convert JSON to CSV",
    steps: [
      ["Paste the JSON", "Use an array of objects. A single object becomes one row."],
      ["Choose a separator", "Comma is the default. Use semicolon if your Excel uses a decimal comma, as in much of Europe."],
      ["Run and download", "Download the .csv file, or copy the text into a spreadsheet."]
    ],
    example: { input: "[{\"name\":\"Ana\",\"address\":{\"city\":\"Leeds\"}},{\"name\":\"Raj\",\"tags\":[\"a\",\"b\"]}]", output: "name,address.city,tags\nAna,Leeds,\nRaj,,\"[\"\"a\"\",\"\"b\"\"]\"", note: "Records do not need the same fields. Missing values are left empty, and lists stay as JSON inside one cell." },
    uses: [
      ["API data in a spreadsheet", "Sort and filter a response in Excel or Google Sheets."],
      ["Imports", "Prepare a file for a CRM, shop or database that accepts CSV."],
      ["Reports", "Give colleagues data in a format they can open."]
    ],
    limits: ["Input must be valid JSON. JSON Lines (one object per line) is not supported.", "If the records are inside a property such as \"data\", paste only that array.", "Lists are not expanded into extra rows."],
    fixes: [
      ["Everything is in one row", "Your records are inside an outer object. Copy only the part from [ to ] and convert that."],
      ["Excel shows all values in column A", "Your regional settings expect a semicolon. Convert again with the semicolon separator."],
      ["Leading zeros disappear in Excel", "Excel turns 00123 into 123. Import through Data, From Text/CSV and set that column to Text."]
    ],
    faqs: [
      ["How are nested objects handled?", "Each nested field gets its own column, with the path as its name. {\"user\":{\"id\":7}} becomes a column called user.id."],
      ["What happens to arrays inside a record?", "They are written into one cell as JSON text, so no data is lost."],
      ["How do I open JSON in Excel?", "Convert it here, download the CSV and open it in Excel. Excel's own Data, Get Data, From JSON also works for complex files."],
      ["Are commas and quotes in my data safe?", "Yes. Values that contain the separator, quotes or line breaks are put in quotes, following the usual CSV rules."],
      ["Is my data sent to a server?", "No. The conversion runs in your browser."]
    ],
    related: ["json-formatter", "excel-to-pdf-converter", "base64-encoder-decoder", "regex-tester"]
  }),
  "base64-encoder-decoder": defineContent({
    title: "Base64 Encoder and Decoder - Text to Base64 Online",
    description: "Encode text to Base64 or decode Base64 to text in your browser. Handles UTF-8, emoji and URL-safe Base64. Nothing you paste is uploaded.",
    h1: "Base64 Encoder and Decoder",
    intro: "Convert text to Base64 and back. Accented letters, emoji and other scripts work, and URL-safe Base64 is accepted when decoding. Everything runs in your browser.",
    keyword: "base64 decode",
    keywords: ["base64 encode", "base64 decoder", "base64 to text", "text to base64", "url safe base64 decode"],
    howTo: "How to encode or decode Base64",
    steps: [
      ["Paste your text", "Plain text to encode, or a Base64 string to decode."],
      ["Choose encode or decode", "Line breaks and spaces inside Base64 are ignored."],
      ["Copy the result", "Use the copy button, or download it as a text file."]
    ],
    example: { input: "Hello, world!\nMode: encode", output: "SGVsbG8sIHdvcmxkIQ==" },
    uses: [
      ["HTTP Basic authentication", "Build or read the user:password part of an Authorization header."],
      ["Reading tokens and config", "Decode a Kubernetes secret, or one section of a JWT."],
      ["Email and data files", "Read content stored as Base64."]
    ],
    limits: ["For text only. Use the image converters for pictures.", "Binary data decoded as text shows unreadable characters."],
    fixes: [
      ["\"Not valid Base64\"", "Look for quotes, a data: prefix or characters missing at the start or end."],
      ["The decoded text is unreadable", "The original was a file, such as an image or a ZIP, or text in an encoding other than UTF-8."],
      ["A JWT does not decode as a whole", "It has three parts separated by dots. Decode the first or second part on its own."]
    ],
    faqs: [
      ["Is Base64 encryption?", "No. It is a reversible way to write data as text. Anyone can decode it, so never treat it as protection for passwords or keys."],
      ["Why does Base64 end with = or ==?", "The text is padded to a multiple of four characters. One or two = signs show how many bytes were missing in the last group."],
      ["What is URL-safe Base64?", "It uses - and _ instead of + and /, so the text can be used in a link. This decoder accepts both forms."],
      ["How much larger does Base64 make data?", "About 33%, because 3 bytes become 4 characters."],
      ["Can I decode secrets here safely?", "The text is processed in your browser and is not sent to our server. For production secrets, a command on your own machine is still the safer habit."]
    ],
    related: ["url-decoder", "json-formatter", "image-to-base64-converter", "sha256-hash-generator"]
  }),
  "url-encoder": defineContent({
    title: "URL Encoder - Percent-Encode Text for Links",
    description: "Encode text for use in a URL. Spaces, &, ?, = and non-English letters become safe percent codes such as %20. Works in your browser.",
    h1: "URL Encoder - Percent-Encode Text",
    intro: "Turn text into a form that is safe inside a link. Characters with a special meaning in URLs, such as & and ?, are replaced with percent codes so they are read as plain text.",
    keyword: "url encode",
    keywords: ["url encoder", "percent encoding", "encodeuricomponent online", "encode url parameter"],
    howTo: "How to URL-encode text",
    steps: [
      ["Paste one value", "Usually a single parameter value, not a whole link."],
      ["Run the encoder", "It gives the same result as encodeURIComponent in JavaScript."],
      ["Insert it in your link", "Place the encoded value after the = sign."]
    ],
    example: { input: "fish & chips?", output: "fish%20%26%20chips%3F", note: "In a link: https://example.com/search?q=fish%20%26%20chips%3F" },
    uses: [
      ["Search and share links", "Pre-fill a message that contains spaces, commas or emoji."],
      ["Campaign links", "Use names with & or + in UTM parameters without breaking them."],
      ["Redirect parameters", "Pass a full URL as a value inside another URL."]
    ],
    limits: ["Every special character is encoded, including : and /. Encoding a complete link makes it unusable as a link.", "Spaces become %20, not +."],
    fixes: [
      ["My link stopped working", "You encoded the whole URL. Encode only the value and leave https://, / and ? as they are."],
      ["I see %2520", "The text was encoded twice. Decode it once, then use that result."],
      ["The form expects + for spaces", "HTML forms use + in query strings. Most servers accept %20 as well."]
    ],
    faqs: [
      ["What is the difference between encodeURI and encodeURIComponent?", "encodeURI keeps characters such as : / ? & so that a full link still works. encodeURIComponent, which this tool matches, encodes them too and is meant for single values."],
      ["Why does a space become %20?", "Spaces are not allowed in URLs. 20 is the hexadecimal code of the space character."],
      ["Which characters are not changed?", "Letters A-Z and a-z, digits, and - _ . ! ~ * ' ( )."],
      ["How are letters such as é or ह encoded?", "They are written as UTF-8 bytes, so é becomes %C3%A9."],
      ["Do I need to encode links I paste in a browser?", "No. Browsers do that for you. Encoding matters when you build links in code, emails or spreadsheets."]
    ],
    related: ["url-decoder", "base64-encoder-decoder", "qr-code-generator", "json-formatter"]
  }),
  "url-decoder": defineContent({
    title: "URL Decoder - Decode %20 and Other Percent Codes",
    description: "Decode a URL-encoded string into readable text. Turn %20, %3A and %2F back into normal characters in your browser, with clear errors.",
    h1: "URL Decoder - Read Percent-Encoded Links",
    intro: "Paste a long, encoded link or parameter and read what it really says. Useful for tracking links, redirect URLs and server logs.",
    keyword: "url decode",
    keywords: ["url decoder", "decode url online", "percent decode", "%20 decoder"],
    howTo: "How to decode a URL",
    steps: [
      ["Paste the encoded text", "A full link or a single value."],
      ["Run the decoder", "Every % code is replaced with its character."],
      ["Decode again if needed", "If the result still contains codes such as %20, it was encoded more than once."]
    ],
    example: { input: "https%3A%2F%2Fexample.com%2F%3Fq%3Dcaf%C3%A9", output: "https://example.com/?q=café" },
    uses: [
      ["Check a redirect", "See where a tracking or login link really leads before you click it."],
      ["Read logs", "Make search terms and paths in server logs readable."],
      ["Debug parameters", "Confirm what your app sends to an API."]
    ],
    limits: ["A + sign stays a +. In form data it stands for a space.", "Text must be UTF-8 encoded, which is the web standard."],
    fixes: [
      ["\"Incomplete or invalid % code\"", "The text was cut in the middle of a code, or contains a real percent sign, such as \"100%\". Write a real percent sign as %25."],
      ["Words are joined with +", "Replace + with a space. The text comes from an HTML form."],
      ["Strange symbols appear", "The link was made with an old encoding such as Latin-1, where é is %E9 instead of %C3%A9."]
    ],
    faqs: [
      ["What does %20 mean?", "A space. % is followed by the character's code in hexadecimal, and 20 is the space."],
      ["What are %3A and %2F?", "A colon and a slash. You often see them together in https%3A%2F%2F, which is https://."],
      ["Is it safe to decode a suspicious link?", "Yes. Decoding only shows the text. The link is not opened, and nothing is sent to our server."],
      ["What does %252F mean?", "It was encoded twice. Decoding once gives %2F, and decoding again gives /."],
      ["Can it decode \\u0026 or &amp;?", "No. Those are JavaScript and HTML escapes, not URL encoding. Both stand for &."]
    ],
    related: ["url-encoder", "base64-encoder-decoder", "http-header-checker", "json-formatter"]
  }),
  "regex-tester": defineContent({
    title: "Regex Tester - Test JavaScript Regular Expressions",
    description: "Test a regular expression against your own text. See every match with its position, use flags such as g, i and m, and copy common patterns.",
    h1: "Regex Tester for JavaScript Patterns",
    intro: "Enter a pattern, flags and some sample text to see what matches and where. It uses the JavaScript regex engine, the same one that runs in browsers and Node.js.",
    keyword: "regex tester",
    keywords: ["test regex online", "javascript regex tester", "regular expression tester", "regex checker"],
    howTo: "How to test a regex",
    steps: [
      ["Enter the pattern", "Leave out the slashes: type \\d+ and not /\\d+/."],
      ["Add flags", "i ignores case, m makes ^ and $ match each line, and s lets . match line breaks."],
      ["Paste sample text and run", "Include text that should not match as well, to catch patterns that are too loose."]
    ],
    example: { input: "Pattern: \\d{4}-\\d{2}-\\d{2}\nText: Due 2026-01-15, paid 2026-01-20", output: "Pattern: /\\d{4}-\\d{2}-\\d{2}/\nTotal Matches: 2\nMatched Values:\n1. 2026-01-15 (index: 4)\n2. 2026-01-20 (index: 21)" },
    uses: [
      ["Form validation", "Check a pattern for postcodes or order numbers before you ship it."],
      ["Log searches", "Build a pattern that finds the lines you need."],
      ["Find and replace", "Test a pattern before you run it over a whole project."]
    ],
    limits: ["JavaScript syntax only. Some PCRE, Python and .NET features are different or missing.", "All matches are counted, and the first 200 are listed.", "A pattern that runs longer than two seconds is stopped."],
    fixes: [
      ["\"Invalid regex pattern or flags\"", "Look for an unclosed ( or [, a stray *, or a flag that JavaScript does not know, such as x."],
      ["No matches, but there should be some", "Check upper and lower case, and add the i flag. In code strings you need double backslashes, but not here."],
      ["One huge match instead of several", ".* takes as much as it can. Use .*? to stop at the first possible end."]
    ],
    faqs: [
      ["Do I need the g flag here?", "No. All matches are always listed. You need g in your own code when you use replace or matchAll."],
      ["What is a simple regex for email addresses?", "[^\\s@]+@[^\\s@]+\\.[^\\s@]+ catches most typing mistakes. Only sending a message proves that an address exists."],
      ["How do I match a literal dot or question mark?", "Put a backslash in front: \\. or \\?."],
      ["Why does my Python regex fail here?", "Python writes named groups as (?P<name>...), while JavaScript uses (?<name>...). Flags such as (?i) at the start are also handled differently."],
      ["What does the index mean?", "The position of the first character of the match, counting from 0."]
    ],
    related: ["json-formatter", "text-case-converter", "url-decoder", "keyword-density-checker"]
  }),
  "markdown-to-html-converter": defineContent({
    title: "Markdown to HTML Converter with GFM Table Support",
    description: "Convert Markdown to clean HTML online. Supports GitHub Flavored Markdown tables, task lists and code blocks. Copy the code or download it.",
    h1: "Markdown to HTML Converter",
    intro: "Paste Markdown and get plain HTML without extra classes or styles, ready for a CMS, email template or static page. GitHub-style tables and task lists are supported.",
    keyword: "markdown to html",
    keywords: ["convert markdown to html", "md to html", "github markdown to html", "gfm to html"],
    howTo: "How to convert Markdown to HTML",
    steps: [
      ["Paste the Markdown", "Headings, lists, links, images, quotes and code blocks all work."],
      ["Choose GFM or standard", "GFM is on by default. Turn it off for strict standard Markdown."],
      ["Copy or download", "Paste the HTML into your page, or download it as an .html file."]
    ],
    example: { input: "## Setup\n\nRun **npm install** first.", output: "<h2>Setup</h2>\n<p>Run <strong>npm install</strong> first.</p>" },
    uses: [
      ["Publish README content", "Reuse project docs on a website."],
      ["CMS and newsletters", "Write in Markdown and paste HTML where the editor needs it."],
      ["Clean HTML from notes", "Move notes from Obsidian or Notion exports to the web."]
    ],
    limits: ["The output is a fragment, without html, head or body tags.", "Raw HTML in your Markdown is passed through unchanged and is not checked for unsafe code.", "Code blocks get a language class but no colours."],
    fixes: [
      ["A table shows as plain text", "Leave an empty line before it and include the |---| row under the header."],
      ["Line breaks disappear", "Markdown joins single line breaks. End a line with two spaces, or leave an empty line for a new paragraph."],
      ["A list turns into a code block", "It is indented by four or more spaces. Reduce the indent."]
    ],
    faqs: [
      ["What is GitHub Flavored Markdown?", "Standard Markdown plus tables, task lists, strikethrough and automatic links."],
      ["Is the HTML safe to publish?", "Yes, if you wrote the Markdown yourself. For text from other people, run the HTML through a sanitizer, because scripts and raw HTML are kept."],
      ["How do I add my own styles?", "Wrap the output in an element with a class and style the tags inside it, for example .article h2."],
      ["Can I convert HTML back to Markdown?", "Not with this tool. Pandoc is a good free option for that."],
      ["How do I get syntax highlighting?", "Add a library such as Prism or highlight.js to your page. It uses the language class on the code blocks."]
    ],
    related: ["html-minifier", "word-counter", "meta-tag-generator", "json-formatter"]
  }),
  "html-minifier": defineContent({
    title: "HTML Minifier - Remove Extra Spaces & Line Breaks",
    description: "Minify HTML online by removing comments, indentation and line breaks. Code samples, scripts and text areas are left exactly as they are.",
    h1: "HTML Minifier",
    intro: "Paste HTML to remove comments, line breaks and indentation. Spaces that a visitor would see, such as the one between two links, are kept, so the page should look the same.",
    keyword: "html minifier",
    keywords: ["minify html", "compress html", "html minify online", "reduce html size"],
    howTo: "How to minify HTML",
    steps: [
      ["Paste the HTML", "A full page or a snippet, such as an email template."],
      ["Run the minifier", "Comments and spaces that have no effect are removed."],
      ["Test before you publish", "Open the result in a browser and compare it with the original."]
    ],
    example: { input: "<!-- list -->\n<ul>\n  <li>One</li>\n  <li>Two</li>\n</ul>", output: "<ul><li>One</li><li>Two</li></ul>" },
    uses: [
      ["Email templates", "Gmail clips long messages at about 102 KB, so smaller HTML helps."],
      ["Embedded snippets", "Fit markup into a JSON value or a database field."],
      ["Static pages", "Save a few KB when you have no build tool."]
    ],
    limits: ["Content of pre, textarea, script and style is not changed.", "Quotes and optional tags are kept.", "Elements that your CSS sets to white-space: pre lose their line breaks, because the tool does not see the CSS."],
    fixes: [
      ["Text lost its line breaks", "It relies on white-space: pre in your CSS. Put it in a pre element, or leave that part out."],
      ["A comment is still there", "Conditional comments for old versions of Outlook are kept on purpose, because email templates need them."],
      ["The result is hardly smaller", "Most of the size is probably in scripts, styles or inline images. Use the CSS or JavaScript minifier for those parts."]
    ],
    faqs: [
      ["How much smaller will my HTML be?", "It depends on the indentation. Heavily indented templates shrink the most, and compact pages barely change."],
      ["Does minifying HTML help SEO?", "Not directly. It can make a page slightly faster, but image sizes, caching and server response usually matter far more."],
      ["Do I need this if my server uses gzip or Brotli?", "The extra gain is small, because repeated spaces compress very well. Turn on compression first."],
      ["Can I undo minification?", "The HTML formatter indents it again, but comments are gone. Keep your original source."],
      ["Does it minify CSS and JavaScript inside the page?", "No, those parts stay as they are. Minify them with the CSS or JavaScript minifier and paste them back."]
    ],
    related: ["html-formatter", "css-minifier", "javascript-minifier", "markdown-to-html-converter"]
  }),
  "css-minifier": defineContent({
    title: "CSS Minifier - Compress CSS Code Online for Free",
    description: "Minify CSS by removing comments, spaces and the last semicolon in each block. Strings, URLs, calc() and selectors keep their meaning.",
    h1: "CSS Minifier",
    intro: "Paste a stylesheet to strip comments and unnecessary spaces. The rules stay the same and in the same order, so the page should look identical.",
    keyword: "css minifier",
    keywords: ["minify css", "compress css", "css compressor", "reduce css file size"],
    howTo: "How to minify CSS",
    steps: [
      ["Paste your CSS", "Plain CSS works. Compile Sass or Less first."],
      ["Run the minifier", "Comments, extra spaces and trailing semicolons are removed."],
      ["Save as a new file", "Name it styles.min.css and keep the readable original."]
    ],
    example: { input: ".btn {\n  color: #fff;\n  padding: 8px 16px;\n}", output: ".btn{color:#fff;padding:8px 16px}" },
    uses: [
      ["Small sites without a build step", "Reduce a hand-written stylesheet before you upload it."],
      ["Critical CSS", "Shrink rules that you place inline in the head of a page."],
      ["Theme custom CSS", "Fit more rules in a CMS field with a character limit."]
    ],
    limits: ["Does not merge duplicate rules, shorten colours or remove unused CSS.", "Comments that start with /*! are kept, because licences use that form.", "Errors in the CSS are not reported or corrected."],
    fixes: [
      ["The styles did not change on the site", "Your browser is showing a cached file. Refresh without the cache, or add ?v=2 to the file name."],
      ["Part of the CSS is ignored", "A missing } in the original affects everything after it. Validate the source first."],
      ["A licence comment is gone", "Start it with /*! instead of /* and minify again."]
    ],
    faqs: [
      ["Is minified CSS faster?", "It downloads slightly faster and works the same. The benefit is largest for big stylesheets on slow connections."],
      ["Does it remove unused CSS?", "No, that needs a tool that checks your pages. The Coverage panel in Chrome DevTools shows what is unused."],
      ["Can I minify Tailwind or Bootstrap?", "They already come minified for production. Use the build command or the .min.css file they provide."],
      ["Are @media and @import rules kept?", "Yes. All rules stay, in the original order."],
      ["Should I edit the minified file?", "No. Edit the original and minify it again."]
    ],
    related: ["html-minifier", "javascript-minifier", "color-picker-tool", "color-palette-generator"]
  }),
  "javascript-minifier": defineContent({
    title: "JavaScript Minifier - Compress JS Online with Terser",
    description: "Minify JavaScript with Terser in your browser. It reads your code, shortens local names, removes comments and points to syntax errors.",
    h1: "JavaScript Minifier",
    intro: "Paste a script and get a much smaller version that does the same. It uses Terser, the minifier behind many build tools, and runs in your browser.",
    keyword: "javascript minifier",
    keywords: ["minify js", "js minifier", "compress javascript", "minify javascript online"],
    howTo: "How to minify JavaScript",
    steps: [
      ["Paste your script", "Plain JavaScript, including modules with import and export."],
      ["Run the minifier", "Comments, spaces and unreachable code go, and local names become short."],
      ["Test the output", "Try it on a test page before you replace the file on your site."]
    ],
    example: { input: "// add two numbers\nfunction add(first, second) {\n  const total = first + second;\n  return total;\n}", output: "function add(n,d){return n+d}" },
    uses: [
      ["Sites without a build step", "Shrink a hand-written script before you upload it."],
      ["Inline snippets", "Shorten a script that you paste into a page or tag manager."],
      ["Bookmarklets", "Put a script on one line."]
    ],
    limits: ["Names of global functions and variables are kept, because other scripts may use them.", "TypeScript and JSX must be compiled first.", "No source map is created.", "Comments with @license, @preserve or /*! are kept."],
    fixes: [
      ["\"This JavaScript has a syntax error\"", "Go to the line and column in the message. The mistake is there or just before it, often a missing bracket."],
      ["The result is empty", "The code has no effect, for example only unused variables in a module, so everything was removed."],
      ["Code that uses function names stopped working", "Local functions get short names. Do not rely on fn.name or on eval in code that you minify."]
    ],
    faqs: [
      ["Can I use the result in production?", "Yes, after a test. For a larger application, let your build tool do it, which also creates source maps."],
      ["Does it obfuscate my code?", "Not on purpose. It is harder to read, but anyone can format it again. Never put secrets in browser code."],
      ["Does it support modern syntax?", "Yes, including arrow functions, classes, async and optional chaining. The syntax is not converted for old browsers."],
      ["Can I reverse it?", "An editor can format the code again, but the comments and original names are gone. Keep the original."],
      ["Is my code uploaded?", "No. Terser runs in your browser."]
    ],
    related: ["css-minifier", "html-minifier", "json-formatter", "regex-tester"]
  }),
  "color-picker-tool": defineContent({
    title: "Color Picker - HEX, RGB, HSL, Shades and Gradients",
    description: "Pick a colour and get HEX, RGB and HSL values, lighter and darker shades, colour harmonies and ready-to-copy CSS gradients.",
    h1: "Color Picker with Shades, Harmonies and Gradients",
    intro: "Choose a base colour and the page updates as you go: colour codes, five shades, matching harmonies and a CSS gradient that you can copy into a stylesheet.",
    keyword: "color picker",
    keywords: ["hex color picker", "rgb color picker", "css gradient generator", "color harmony generator", "hex to rgb"],
    howTo: "How to use the color picker",
    steps: [
      ["Choose a base colour", "Use the picker, click a swatch or type a HEX code."],
      ["Pick a harmony and gradient", "Choose an end colour, a gradient type and an angle."],
      ["Copy what you need", "Copy a colour code or the full CSS gradient from the result panel."]
    ],
    example: { input: "Base #0F766E, end #22D3EE, linear, 135 degrees", output: "background: linear-gradient(135deg, #0F766E 0%, #22D3EE 100%);" },
    uses: [
      ["Buttons and hover states", "Take the lighter and darker shades of your main colour."],
      ["Backgrounds", "Try linear, radial and conic gradients before you write the CSS."],
      ["Convert codes", "Get RGB and HSL values from a HEX code."]
    ],
    limits: ["Solid colours only. There is no transparency control.", "It does not check text contrast. Use a WCAG contrast checker for that."],
    fixes: [
      ["My typed colour is ignored", "Use 3 or 6 hex digits, such as #0F7 or #0F766E. Colour names are not read here."],
      ["The gradient looks grey in the middle", "The two colours are opposites. Choose an end colour closer on the colour wheel."],
      ["Colours look different on my phone", "Screens vary. Compare the codes, not what you see."]
    ],
    faqs: [
      ["How do I convert HEX to RGB?", "Type the HEX code as the base colour. The RGB value is shown with it. #0F766E is rgb(15, 118, 110)."],
      ["What is a triadic colour scheme?", "Three colours spaced evenly around the colour wheel, 120 degrees apart. It is lively, so let one colour dominate."],
      ["Which gradient type should I use?", "Linear for most backgrounds, radial for a glow and conic for pie-like or metallic effects."],
      ["Can I pick a colour from a picture?", "Use the Image Color Picker, which reads the colour where you click."],
      ["What contrast do I need for text?", "WCAG AA asks for a ratio of at least 4.5:1 for normal text and 3:1 for large text."]
    ],
    related: ["color-palette-generator", "image-color-picker", "css-minifier", "favicon-generator"]
  }),
  "color-palette-generator": defineContent({
    title: "Color Palette Generator - 5 Matching Colours",
    description: "Create a five-colour palette from one colour, HEX code or word: a base, an accent, a highlight, a dark and a light neutral.",
    h1: "Color Palette Generator",
    intro: "Enter one colour and get a set of five that work together: your base colour, an accent, a highlight, and a dark and light neutral for text and backgrounds.",
    keyword: "color palette generator",
    keywords: ["colour palette generator", "palette from hex", "website color scheme generator", "brand color palette"],
    howTo: "How to generate a palette",
    steps: [
      ["Enter a colour", "A HEX code such as #0F766E or a name such as teal. Leave it empty for a random palette."],
      ["Run the tool", "Five swatches appear with their HEX codes."],
      ["Give each colour a job", "Use the base for buttons, the light neutral for backgrounds and the dark neutral for text."]
    ],
    example: { input: "blue", output: "#2563EB as the base, plus an accent, a highlight, a dark neutral and a light neutral", note: "The same input always gives the same palette, so you can return to it later." },
    uses: [
      ["New website or app", "Start with a consistent set instead of choosing colours one by one."],
      ["Slides and documents", "Keep charts and headings in one colour family."],
      ["Brand drafts", "Explore directions from one colour a client likes."]
    ],
    limits: ["Always five colours.", "Colours cannot be locked or edited here.", "Contrast is not checked."],
    fixes: [
      ["The palette is too bright", "Start with a softer base, for example #5B7C99 instead of #0066FF."],
      ["My word gave an unexpected colour", "Words that are not colour names are turned into a colour by a fixed formula. Enter a HEX code for control."],
      ["Text is hard to read", "Use only the dark neutral for text on the light neutral, and check the contrast ratio."]
    ],
    faqs: [
      ["How many colours should a website use?", "One main colour, one accent and a few neutrals are enough for most sites. A common guide is 60% neutral, 30% main and 10% accent."],
      ["Can I start from my logo colour?", "Yes. Read the HEX code with the Image Color Picker and enter it here."],
      ["How are the colours chosen?", "The hue of your base colour is shifted for the accent and highlight. The neutrals are nearly grey versions with a slight tint."],
      ["How do I use the palette in CSS?", "Save the codes as variables, for example :root { --primary: #2563EB; }, and refer to them with var(--primary)."],
      ["Are the palettes free to use in client work?", "Yes. Colour codes are not protected by copyright. A brand's colour can be protected as a trademark in its own field."]
    ],
    related: ["color-picker-tool", "image-color-picker", "favicon-generator", "css-minifier"]
  })
};
