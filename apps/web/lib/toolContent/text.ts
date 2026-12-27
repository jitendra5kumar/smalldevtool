import { defineContent, type ToolSeo } from "./define";

export const textContent: Record<string, ToolSeo> = {
  "article-rewriter": defineContent({
    title: "Article Rewriter - Reword Text in Four Tones, Free",
    description: "Reword an article or paragraph in a professional, casual, educational or persuasive tone. Includes tips for keeping facts and quotes right.",
    h1: "Article Rewriter - Reword Text in a New Tone",
    intro: "Paste a draft, choose a tone and get a reworded version to edit. Treat the result as a second draft: check facts, names and quotes before you publish.",
    keyword: "article rewriter",
    keywords: ["rewrite article", "text rewriter", "content rewriter", "reword text online", "sentence rewriter"],
    howTo: "How to rewrite an article",
    steps: [
      ["Paste one section at a time", "About 300 to 500 words gives a more careful result than a full article."],
      ["Choose a tone", "Professional, casual, educational or persuasive."],
      ["Compare and edit", "Read the result next to the original and correct anything that changed the meaning."]
    ],
    uses: [
      ["Refresh old posts", "Rework dated wording before you add new information."],
      ["Change the audience", "Turn a formal report into a friendlier newsletter."],
      ["Get unstuck", "See another way to phrase a paragraph you are not happy with."]
    ],
    limits: ["Rewriting is done by an AI service. When it is not available, a basic word list swaps common words and phrases, and the tool tells you if nothing changed.", "Long texts may be cut off, so work in sections.", "It does not add sources or check facts."],
    fixes: [
      ["Only one or two words changed", "The AI service was not available for that run. Try again later."],
      ["The ending is missing", "The text was too long for one run. Split it into shorter sections."],
      ["The meaning shifted", "Put the original sentence back, or rewrite it in simpler words and run it again."]
    ],
    faqs: [
      ["Is a rewritten article plagiarism-free?", "Not automatically. Rewording someone else's work without credit can still be plagiarism. Rewrite your own text, or cite the source."],
      ["Will Google penalise rewritten content?", "Google's guidelines target pages made mainly to rank without adding value. Rewriting other sites' articles falls into that group. Add your own experience, data or examples."],
      ["What is the difference between this and the paraphrasing tool?", "The rewriter changes the tone of a longer text. The paraphrasing tool is meant for sentences and short paragraphs."],
      ["Will an AI detector flag the result?", "It may. Detectors are unreliable in both directions. If your school or client has rules about AI, follow them."],
      ["Can I rewrite text in other languages?", "English gives the best results. Other languages may work when the AI service is available, but review them carefully."]
    ],
    related: ["paraphrasing-tool", "grammar-checker", "word-counter", "plagiarism-checker"]
  }),
  "paraphrasing-tool": defineContent({
    title: "Paraphrasing Tool - Rephrase Sentences in 4 Modes",
    description: "Rephrase a sentence or paragraph in standard, fluency, creative or formal mode. See how to paraphrase a source properly and cite it.",
    h1: "Paraphrasing Tool - Rephrase a Sentence or Paragraph",
    intro: "Get another way to say the same thing. Choose a mode, compare the result with your original and keep the wording that says it best.",
    keyword: "paraphrasing tool",
    keywords: ["paraphrase online", "rephrase sentence", "sentence rephraser", "reword paragraph"],
    howTo: "How to paraphrase a text",
    steps: [
      ["Paste a sentence or paragraph", "Short passages keep their meaning better."],
      ["Choose a mode", "Standard is balanced, fluency smooths the text, creative changes more and formal suits reports."],
      ["Check the meaning", "Make sure that numbers, negatives and technical terms are still right."]
    ],
    uses: [
      ["Avoid repetition", "Rephrase a point you make more than once."],
      ["Simplify", "Try a clearer version of a complicated sentence."],
      ["Language learning", "See how the same idea can be expressed differently."]
    ],
    limits: ["Rephrasing is done by an AI service. When it is not available, a basic word list swaps common words and phrases, and the tool tells you if nothing changed.", "It does not add citations.", "Technical and legal wording may lose precision."],
    fixes: [
      ["The text barely changed", "The AI service was not available, or the text was very short. Try again later, or paste a full sentence."],
      ["A technical term was replaced", "Put it back by hand. Terms should stay the same throughout a document."],
      ["It sounds unnatural", "Try fluency mode, or shorten the original sentence first."]
    ],
    faqs: [
      ["Do I need to cite a paraphrased source?", "Yes. The idea still belongs to the author, even in your own words."],
      ["What is the difference between paraphrasing and summarising?", "A paraphrase keeps all the detail in new words and is about the same length. A summary keeps only the main points."],
      ["Which mode should I use for an essay?", "Formal, followed by your own edit. Check your school's rules on AI tools first."],
      ["How do I paraphrase without a tool?", "Read the passage, put it away, write the idea from memory, then compare it with the original and cite it."],
      ["Is my text stored?", "It is sent to our server and may be passed to OpenAI to create the result. A result can be cached for a few minutes, so leave out confidential details."]
    ],
    related: ["article-rewriter", "grammar-checker", "plagiarism-checker", "word-counter"]
  }),
  "grammar-checker": defineContent({
    title: "Grammar Checker - Fix Punctuation, Spacing & Capitals",
    description: "Clean up punctuation, spacing and capital letters in your text, with AI grammar correction when available. See what to check yourself.",
    h1: "Grammar Checker and Text Clean-Up",
    intro: "Paste a message, email or paragraph and get a cleaned-up version to compare with your original. You always decide which changes to keep.",
    keyword: "grammar checker",
    keywords: ["check grammar online", "grammar correction", "punctuation checker", "correct sentence online"],
    howTo: "How to check your grammar",
    steps: [
      ["Paste your text", "Work in sections of a few paragraphs."],
      ["Run the check", "The corrected text appears in the result box."],
      ["Compare both versions", "Changes are not highlighted, so read them side by side."]
    ],
    example: { input: "thanks for your email .  we will reply soon", output: "Thanks for your email. We will reply soon" },
    uses: [
      ["Emails and messages", "Remove small mistakes before you press send."],
      ["Copied text", "Fix the double spaces and lost capitals that come from PDFs."],
      ["Second language", "Get a cleaner version of a sentence you are unsure about."]
    ],
    limits: ["Full grammar correction uses an AI service. When it is not available, a basic clean-up fixes spacing, capitals, missing apostrophes, common misspellings and a few simple mistakes.", "Changes are not marked or explained.", "Paragraph breaks may be removed."],
    fixes: [
      ["A clear mistake was not corrected", "The AI service was not available for that run, so only the basic clean-up ran. Try again later."],
      ["My paragraphs were joined", "Check one paragraph at a time."],
      ["It changed a name or term", "Keep your version. Automatic tools do not know your product names."]
    ],
    faqs: [
      ["Which mistakes should I look for myself?", "Words that are spelled correctly but wrong, such as their and there, missing words, and sentences that are too long. Reading aloud helps to find them."],
      ["Does it support British and American English?", "There is no setting for it. Results follow the style of your text in most cases, so check words such as colour and color."],
      ["Does it show why something was changed?", "No. It returns the corrected text only."],
      ["Can I use it for a thesis or contract?", "Use it for a first clean-up only. Important documents need a careful human reader."],
      ["Does it check spelling?", "The AI service corrects spelling as part of the text. The basic clean-up knows only a short list of common misspellings, so use the spell checker in your browser or word processor too."]
    ],
    related: ["paraphrasing-tool", "word-counter", "text-to-speech", "article-rewriter"]
  }),
  "plagiarism-checker": defineContent({
    title: "Text Comparison Checker - Find Matching Sentences",
    description: "Compare two texts to find identical sentences, or find sentences you repeated in one text. Works offline from the web: no internet search.",
    h1: "Plagiarism Checker for Comparing Two Texts",
    intro: "Paste a text and a reference to see how many sentences are identical. Without a reference, the tool finds sentences repeated within your own text. It does not search the web or academic databases.",
    keyword: "compare two texts for plagiarism",
    keywords: ["text similarity checker", "compare text for plagiarism", "duplicate sentence finder", "check copied sentences"],
    howTo: "How to compare two texts",
    steps: [
      ["Paste the text to check", "This is your main text."],
      ["Add a reference text", "Paste the source you want to compare with. Leave it empty to look for repeats in your own text."],
      ["Read the score", "It shows the share of sentences in your text that also appear, word for word, in the reference."]
    ],
    example: { input: "Text: The sky looks blue at noon. Birds sing in the morning.\nReference: Birds sing in the morning. Cats sleep all day.", output: "Estimated Similarity Score: 50%\nMatched Sentences: 1\nExample Match: Birds sing in the morning" },
    uses: [
      ["Check against a known source", "See whether notes copied from an article ended up in your draft."],
      ["Compare two submissions", "Look for shared sentences in two assignments."],
      ["Edit long documents", "Find sentences you pasted twice."]
    ],
    limits: ["Only exact sentence matches count. One changed word means no match.", "No web, journal or student-paper search.", "Sentences of 12 characters or fewer are ignored."],
    fixes: [
      ["The score is 0% but the texts are similar", "The sentences were reworded. This tool finds identical sentences only."],
      ["A match was missed", "Different quotation marks, spaces or capitals count as a difference. Clean up both texts first."],
      ["I need a report for my university", "Use the service your institution provides, such as Turnitin."]
    ],
    faqs: [
      ["Does this search the internet for copies?", "No. It compares only the texts you paste. To check a sentence on the web, search for it in quotation marks."],
      ["Is 0% proof that my text is original?", "No. It means that no identical sentence was found in the reference you gave."],
      ["What similarity score is acceptable?", "There is no universal limit. Quotes and references raise a score without being plagiarism. Your institution's policy decides."],
      ["Can it find paraphrased copying?", "No. That needs a tool that compares meaning, and a person to judge the result."],
      ["Is my text added to a database?", "No. Your text is compared and returned. The result may be cached for a few minutes."]
    ],
    related: ["paraphrasing-tool", "word-counter", "keyword-density-checker", "grammar-checker"]
  }),
  "text-to-speech": defineContent({
    title: "Text to Speech - Turn Short Text into Audio Online",
    description: "Listen to short text read aloud in your browser. Learn how to write text so numbers, names and pauses sound natural, and what the limits are.",
    h1: "Text to Speech for Short Texts",
    intro: "Paste a sentence or short paragraph and play it as audio. It is handy for checking how a text sounds, hearing a pronunciation or making a short voice prompt.",
    keyword: "text to speech",
    keywords: ["read text aloud", "text to audio", "text to voice online", "tts online"],
    howTo: "How to convert text to speech",
    steps: [
      ["Paste a short text", "One or two sentences work most reliably."],
      ["Choose a voice and speed", "These settings apply when the AI voice service is available."],
      ["Press play", "Listen in the result panel. Edit the text and run it again if something sounds wrong."]
    ],
    uses: [
      ["Proofreading", "Mistakes and long sentences are easier to hear than to see."],
      ["Pronunciation", "Hear how an English word or phrase is said."],
      ["Accessibility", "Listen to a short passage instead of reading it."]
    ],
    limits: ["Up to 1,800 characters with the AI voice.", "When the AI voice is not available, a basic Google voice is used. It handles about 200 characters and ignores the voice and speed settings.", "No background music or voice cloning."],
    fixes: [
      ["Nothing plays", "Shorten the text to one sentence. The basic voice fails with long texts."],
      ["The voice does not change", "The basic voice is in use. Try again later for the AI voices."],
      ["A name or abbreviation sounds wrong", "Write it as it sounds, for example \"sequel\" for SQL, or put spaces between letters."]
    ],
    faqs: [
      ["Which languages are supported?", "The voices are set up for English, including Indian English. Text in other languages may be read with the wrong pronunciation."],
      ["How do I add a pause?", "Use a full stop or start a new sentence. A comma gives a shorter pause."],
      ["Can I use the audio in a video?", "Check the terms of the voice provider first, and tell viewers when a voice is AI-generated where the platform requires it."],
      ["Can I convert a whole book?", "No. This tool is for short passages. For long texts, use the read-aloud feature in your browser, phone or e-reader."],
      ["Is my text private?", "It is sent to our server and on to the voice provider, OpenAI or Google. Do not paste confidential text."]
    ],
    related: ["word-counter", "grammar-checker", "text-case-converter", "paraphrasing-tool"]
  }),
  "lorem-ipsum-generator": defineContent({
    title: "Lorem Ipsum Generator - Placeholder Text by Words",
    description: "Generate lorem ipsum placeholder text with an exact word count from 1 to 1,000. See how many words fit common design elements.",
    h1: "Lorem Ipsum Generator by Word Count",
    intro: "Get placeholder text with exactly the number of words your layout needs, from a 5-word headline to a 1,000-word page.",
    keyword: "lorem ipsum generator",
    keywords: ["placeholder text generator", "dummy text generator", "lorem ipsum words", "filler text"],
    howTo: "How to generate lorem ipsum",
    steps: [
      ["Enter a word count", "From 1 to 1,000. Leave it empty for 20 words."],
      ["Run the tool", "The text starts with the familiar \"Lorem ipsum dolor sit amet\"."],
      ["Copy it into your design", "Replace it with real text before you publish."]
    ],
    example: { input: "8", output: "Lorem ipsum dolor sit amet consectetur adipiscing elit." },
    uses: [
      ["Wireframes and mock-ups", "Show where text goes before the copy is written."],
      ["Testing templates", "See how a card or page behaves with short and long text."],
      ["Font previews", "Compare typefaces with neutral text."]
    ],
    limits: ["One block of text without paragraphs or HTML.", "The standard passage repeats after 69 words."],
    fixes: [
      ["I need several paragraphs", "Run it with a smaller count, for example 60, and paste it several times."],
      ["The text looks too even", "Real copy varies more. Mix short and long blocks to test your layout properly."],
      ["Spell check underlines everything", "Set the language of the text block to Latin, or turn off proofing for it."]
    ],
    faqs: [
      ["What does lorem ipsum mean?", "It is scrambled Latin based on a work by Cicero from 45 BC. It has no proper meaning, which keeps attention on the design."],
      ["How many words do I need for a paragraph?", "About 40 to 80 for a normal web paragraph, 5 to 10 for a headline and 15 to 25 for a card description."],
      ["Does placeholder text hurt SEO?", "Only if it is published and indexed. Search your site for \"lorem ipsum\" before you launch."],
      ["Should I use real text instead?", "When you can, yes. Real content shows problems early, such as long names and translated labels."],
      ["Can I use it commercially?", "Yes. The text is in the public domain."]
    ],
    related: ["word-counter", "text-case-converter", "color-palette-generator", "random-name-generator"]
  }),
  "seo-title-generator": defineContent({
    title: "SEO Title Generator - Page & Blog Title Ideas",
    description: "Get up to 10 title ideas for a page or blog post from a keyword and search intent, with advice on length and on avoiding clickbait.",
    h1: "SEO Title Generator for Pages and Blog Posts",
    intro: "Enter a keyword and the kind of search you want to answer, and get a list of title ideas. Pick one, then edit it until it describes your page exactly.",
    keyword: "seo title generator",
    keywords: ["title tag generator", "blog title generator", "meta title ideas", "headline generator"],
    howTo: "How to generate SEO titles",
    steps: [
      ["Enter one keyword", "Use the phrase people search for, such as \"meal prep for beginners\"."],
      ["Choose the intent", "Informational for guides, commercial for comparisons, transactional for product pages."],
      ["Edit the best idea", "Add something true and specific, such as a number, a year or your audience."]
    ],
    uses: [
      ["Blog posts", "Start with ten angles instead of an empty line."],
      ["Refreshing old pages", "Try a clearer title on a page with many impressions and few clicks."],
      ["Product and service pages", "Say what it is and who it is for."]
    ],
    limits: ["Ideas come from an AI service. When it is not available, you get ten standard templates with your keyword.", "It does not know search volume or your competitors.", "Check that each title matches what your page delivers."],
    fixes: [
      ["Titles look like templates", "The AI service was not available. Use them as a starting point, or try again later."],
      ["The title is cut off in Google", "Put the important words first and keep it under about 60 characters."],
      ["Google shows a different title", "Google can rewrite titles that are long, repetitive or do not match the page heading."]
    ],
    faqs: [
      ["How long should an SEO title be?", "There is no fixed limit, but about 50 to 60 characters usually displays in full. Google cuts by width, not by a character count."],
      ["Should the title and H1 be the same?", "They can be, and should at least agree. A small difference is fine, for example a longer H1."],
      ["Do I need the exact keyword in the title?", "Use natural words that match the search. An exact phrase is not required, and repeating it does not help."],
      ["Should I add the current year?", "Only when the page is really updated for that year."],
      ["How do I know if a new title works?", "Compare clicks and click-through rate for the page in Google Search Console, for a few weeks before and after the change."]
    ],
    related: ["meta-tag-generator", "keyword-density-checker", "word-counter", "youtube-title-generator"]
  }),
  "meta-tag-generator": defineContent({
    title: "Meta Tag Generator - Title, Description & Open Graph",
    description: "Generate title, meta description, canonical and Open Graph tags for a web page. Copy the HTML and learn where each tag shows up.",
    h1: "Meta Tag Generator for Web Pages",
    intro: "Fill in a title, description and URL and copy finished HTML for the head of your page. It includes the tags for search results and for link previews on social networks.",
    keyword: "meta tag generator",
    keywords: ["meta description generator", "open graph generator", "og tags generator", "canonical tag generator"],
    howTo: "How to create meta tags",
    steps: [
      ["Write a title and description", "Describe this page only. Every page needs its own."],
      ["Add the canonical URL", "Use the full address, including https://."],
      ["Paste the code in the head", "Replace existing title and description tags, so that they do not appear twice."]
    ],
    example: { input: "Title: Oak Desks | Hill Furniture\nDescription: Solid oak desks made in Leeds.\nURL: https://example.com/oak-desks", output: "<title>Oak Desks | Hill Furniture</title>\n<meta name=\"description\" content=\"Solid oak desks made in Leeds.\" />\n<link rel=\"canonical\" href=\"https://example.com/oak-desks\" />\n<meta property=\"og:title\" content=\"Oak Desks | Hill Furniture\" />\n<meta property=\"og:description\" content=\"Solid oak desks made in Leeds.\" />\n<meta property=\"og:url\" content=\"https://example.com/oak-desks\" />" },
    uses: [
      ["Static sites", "Add complete tags without a plugin."],
      ["Link previews", "Control the title and text that appear when a page is shared."],
      ["Templates", "Create a reference snippet for a developer."]
    ],
    limits: ["No og:image or Twitter card tags. Add those yourself for a preview picture.", "Length is not checked. Aim for about 60 characters for titles and 155 for descriptions.", "Without a URL, https://example.com is used as a placeholder. Replace it."],
    fixes: [
      ["Google shows another description", "Google often takes text from the page that fits the search better. A specific description improves your chances."],
      ["The shared link has no picture", "Add <meta property=\"og:image\" content=\"https://...\"> with an image of 1200 x 630 px."],
      ["The old preview still shows", "Social networks cache previews. Refresh it with the Facebook Sharing Debugger or LinkedIn Post Inspector."]
    ],
    faqs: [
      ["Do meta keywords help SEO?", "No. Google has ignored the keywords tag since 2009. The field is optional and the tag is left out when it is empty."],
      ["Is the meta description a ranking factor?", "No, but it can influence whether people click your result."],
      ["What does a canonical tag do?", "It tells search engines which address is the main one when the same content is available at several URLs."],
      ["What are Open Graph tags for?", "Facebook, LinkedIn, WhatsApp, Slack and others read them to build a link preview."],
      ["Where do the tags go?", "Anywhere between <head> and </head>. They do not work in the body."]
    ],
    related: ["meta-tag-analyzer", "seo-title-generator", "xml-sitemap-generator", "favicon-generator"]
  }),
  "meta-tag-analyzer": defineContent({
    title: "Meta Tag Analyzer - Find Missing SEO Tags in HTML",
    description: "Paste a page's HTML to check its title, meta description, canonical and Open Graph tags. See which ones are missing and what to fix first.",
    h1: "Meta Tag Analyzer - Check a Page's HTML",
    intro: "Paste the source code of a page and see which important tags are present or missing. It is a quick check before you publish a page or a template.",
    keyword: "meta tag analyzer",
    keywords: ["meta tag checker", "check meta tags", "meta description checker", "og tag checker"],
    howTo: "How to check meta tags",
    steps: [
      ["Copy the page source", "Open the page, press Ctrl+U (Cmd+Option+U on a Mac) and copy everything in the head."],
      ["Paste it here", "This tool reads HTML. It does not open a URL for you."],
      ["Fix what is missing", "Start with the title, then the description, canonical and Open Graph tags."]
    ],
    example: { input: "<title>Oak Desks</title>\n<meta name=\"description\" content=\"Solid oak desks.\">", output: "Meta SEO Score: 33/100\nTitle Tag: Present\nMeta Description: Present\nMeta Keywords: Missing\nCanonical URL: Missing\nOpenGraph Title: Missing\nOpenGraph Description: Missing" },
    uses: [
      ["Before launch", "Catch a template that forgot its description."],
      ["After a redesign", "Confirm that a new theme still prints your tags."],
      ["Reviewing a client site", "Get a first impression of the basics."]
    ],
    limits: ["Checks whether tags exist, not whether they are well written.", "Meta keywords count towards the score, although Google ignores them. A page without them can be perfectly fine.", "Tags are found only when name or property comes first, as in <meta name=\"description\" ...>."],
    fixes: [
      ["A tag exists but shows as missing", "The attributes are in another order, or the tag is added by JavaScript. Copy the rendered HTML from the Elements panel in DevTools."],
      ["The score is 83 and only keywords are missing", "That is fine. You can ignore meta keywords."],
      ["The title shows as missing", "The title contains a line break or extra attributes. Put it on one line."]
    ],
    faqs: [
      ["Which meta tags matter most for SEO?", "The title. After that, a unique description, a correct canonical and no accidental noindex."],
      ["Does it detect noindex?", "No. Search the source for \"noindex\" yourself. It keeps a page out of Google."],
      ["Can I enter a URL instead?", "No, paste the HTML. That also lets you check pages that are not public yet."],
      ["Does a score of 100 mean the page will rank?", "No. It only means that the six tags are there. Useful content and links matter far more."],
      ["Why are there two titles in my source?", "Often a theme and a plugin both add one. Turn one off, because duplicate tags confuse crawlers."]
    ],
    related: ["meta-tag-generator", "http-header-checker", "keyword-density-checker", "seo-title-generator"]
  }),
  "keyword-density-checker": defineContent({
    title: "Keyword Density Checker - Word Frequency in a Text",
    description: "See the most used words in your text, or how often a word or phrase appears. Learn why there is no ideal keyword density to aim for.",
    h1: "Keyword Density Checker",
    intro: "Paste a text to see its 12 most frequent words, or check how often one word or phrase appears. Use it to spot repetition, not to reach a target percentage.",
    keyword: "keyword density checker",
    keywords: ["word frequency counter", "keyword frequency", "keyword density tool", "check keyword stuffing"],
    howTo: "How to check keyword density",
    steps: [
      ["Paste the text", "Only the article itself, without menus and footers."],
      ["Add a keyword if you have one", "A single word or a phrase such as \"running shoes\"."],
      ["Look for repetition", "Rephrase sentences where the same word keeps returning."]
    ],
    example: { input: "Text: best seo tools and seo tools\nKeyword: seo tools", output: "Keyword: seo tools\nCount: 2\nTotal Words: 6\nDensity: 33.33%" },
    uses: [
      ["Avoid keyword stuffing", "Find a phrase you used too often without noticing."],
      ["Check the topic", "See whether the most used words really match your subject."],
      ["Edit your style", "Spot filler words that you repeat."]
    ],
    limits: ["Only letters a-z and digits are counted. Accented letters split words, so it suits English best.", "Words shorter than 3 letters are left out of the top list.", "Singular and plural are counted separately."],
    fixes: [
      ["Common words fill the list", "Words such as \"the\" and \"and\" are included. Look at the topic words below them."],
      ["My keyword shows 0", "Check the spelling, and whether the text uses the plural."],
      ["The totals differ from Word", "Hyphenated words are counted here as two words."]
    ],
    faqs: [
      ["What is a good keyword density?", "There is no ideal number, and Google does not publish one. Write naturally and use the phrase where a reader expects it."],
      ["How is density calculated?", "Number of times the keyword appears, divided by the total number of words, times 100."],
      ["What counts as keyword stuffing?", "Repeating a phrase so often that the text sounds unnatural. Google lists it as spam."],
      ["Should I use synonyms?", "Yes, when they fit. Search engines understand related words, and the text reads better."],
      ["Can it analyse a web page?", "Copy the text from the page and paste it here. The tool does not open URLs."]
    ],
    related: ["word-counter", "seo-title-generator", "meta-tag-analyzer", "plagiarism-checker"]
  }),
  "xml-sitemap-generator": defineContent({
    title: "XML Sitemap Generator - Build a Sitemap from a List",
    description: "Create an XML sitemap from your domain and a list of page paths. Download sitemap.xml and see how to submit it to Google Search Console.",
    h1: "XML Sitemap Generator",
    intro: "Paste a list of your pages and get a valid sitemap.xml to upload to your site. It suits small and static sites whose platform does not create a sitemap for you.",
    keyword: "xml sitemap generator",
    keywords: ["create sitemap xml", "sitemap generator", "sitemap.xml file", "google sitemap generator"],
    howTo: "How to create an XML sitemap",
    steps: [
      ["Enter your domain", "Without a path, for example example.com or www.example.com. Use the version your site redirects to."],
      ["Paste your pages", "One per line, as paths or full URLs. The home page is added for you."],
      ["Upload and submit", "Save the file as sitemap.xml in your site's root folder, then submit it in Google Search Console."]
    ],
    example: { input: "Domain: example.com\nPages: /about", output: "<?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<urlset xmlns=\"http://www.sitemaps.org/schemas/sitemap/0.9\">\n  <url>\n    <loc>https://example.com/</loc>\n    <changefreq>weekly</changefreq>\n    <priority>0.8</priority>\n  </url>\n  <url>\n    <loc>https://example.com/about</loc>\n    <changefreq>weekly</changefreq>\n    <priority>0.8</priority>\n  </url>\n</urlset>" },
    uses: [
      ["Static HTML sites", "Give search engines a full list of your pages."],
      ["New sites", "Help pages with few links to be found."],
      ["Site moves", "List the new URLs after a change of structure."]
    ],
    limits: ["It does not crawl your site. Only the pages you list are included.", "All URLs use https and share one priority and change frequency.", "A sitemap file can hold up to 50,000 URLs."],
    fixes: [
      ["Search Console says \"Couldn't fetch\"", "Open the sitemap URL in a private window. It must load without a login and must not be blocked in robots.txt."],
      ["URLs are listed under another domain", "All pages in the sitemap use the domain you enter. Make one sitemap per domain."],
      ["Pages are discovered but not indexed", "A sitemap only helps Google find pages. Improve their content and link to them from other pages."]
    ],
    faqs: [
      ["Do I need a sitemap?", "Small sites with good internal links can do without one, but it does no harm. It helps most for new, large or poorly linked sites."],
      ["Do priority and changefreq matter?", "Google ignores both. They are part of the format and other search engines may read them."],
      ["Where do I put sitemap.xml?", "In the root folder, so it opens at https://yourdomain.com/sitemap.xml. Add a line with Sitemap: and that URL to robots.txt."],
      ["Which pages should I leave out?", "Pages with noindex, redirects, error pages, and duplicates that point to another canonical URL."],
      ["Does WordPress need this?", "No. WordPress creates one at /wp-sitemap.xml, and SEO plugins create their own."]
    ],
    related: ["meta-tag-generator", "http-header-checker", "website-uptime-checker", "seo-title-generator"]
  }),
  "backlink-checker": defineContent({
    title: "Backlink Checker - Live Lookup and Free Alternatives",
    description: "Try a live backlink lookup for a domain, and see how to find your backlinks for free in Google Search Console and Bing Webmaster Tools.",
    h1: "Backlink Checker",
    intro: "Enter a site to request its backlinks from an outside data source. That source is often unavailable. When it is, the tool says so and never shows sample data. The free methods below work for your own site at any time.",
    keyword: "backlink checker",
    keywords: ["check backlinks free", "find backlinks", "who links to my site", "backlinks in search console"],
    howTo: "How to check your backlinks",
    steps: [
      ["Try the lookup", "Enter a domain. If live data is available, it is shown."],
      ["Open Google Search Console", "For your own verified site, choose Links in the menu to see top linking sites and pages."],
      ["Review the links", "Look for relevant sites, broken targets and pages that attract links."]
    ],
    uses: [
      ["Find your best content", "See which pages other sites link to."],
      ["Repair lost links", "Redirect old URLs that still receive links."],
      ["Follow up on mentions", "Ask sites that mention you to add a link."]
    ],
    limits: ["The live lookup depends on an outside provider and often returns no data.", "It has no link index of its own.", "Search Console and Bing show data only for sites you have verified."],
    fixes: [
      ["\"Backlink data is not available right now\"", "The outside source did not answer. Use Google Search Console for your own site."],
      ["Search Console shows few links", "It lists a sample, and new sites have little data. Check again after a few weeks."],
      ["I want a competitor's backlinks", "That needs an SEO service with its own index. Several offer a limited free lookup."]
    ],
    faqs: [
      ["How can I see who links to my site for free?", "Verify the site in Google Search Console and open the Links report. Bing Webmaster Tools offers a similar report."],
      ["How many backlinks do I need?", "There is no number. A few links from relevant, trusted sites are worth more than hundreds from unrelated ones."],
      ["Should I buy backlinks?", "No. Links bought to influence rankings break Google's spam policies."],
      ["Should I disavow bad links?", "Rarely. Google says most sites never need the disavow tool. Use it only if you have a manual action, or paid links that you cannot remove."],
      ["Why do tools show different numbers?", "Each one crawls the web itself and counts in its own way."]
    ],
    related: ["keyword-rank-checker", "http-header-checker", "xml-sitemap-generator", "meta-tag-analyzer"]
  }),
  "keyword-rank-checker": defineContent({
    title: "Keyword Rank Checker - Rough Position Estimate",
    description: "Get a rough check of whether a domain appears for a keyword on Google, Bing or DuckDuckGo, and learn to find your real average position.",
    h1: "Keyword Rank Checker (Estimate)",
    intro: "Enter a domain and a keyword for a rough look at whether the site appears in a results page. Search engines often block automated requests, so confirm the answer in Google Search Console.",
    keyword: "keyword rank checker",
    keywords: ["check google ranking", "keyword position checker", "website rank for keyword", "serp checker"],
    howTo: "How to check a keyword ranking",
    steps: [
      ["Enter the domain and keyword", "Use the domain without a path, such as example.com."],
      ["Choose a search engine", "Google is the default."],
      ["Confirm the result", "Open the search link in a private window, or look at Search Console for your own site."]
    ],
    uses: [
      ["Quick look", "See if a page shows up at all for a phrase."],
      ["Compare engines", "Open the same search on Google, Bing and DuckDuckGo."],
      ["Start of an SEO check", "Collect phrases to examine properly in Search Console."]
    ],
    limits: ["This is an estimate based on one page of results, not a rank tracker.", "\"Not found\" often means that the search engine did not return normal results to our server.", "It cannot choose a country, city or device."],
    fixes: [
      ["My site ranks, but the tool says not found", "Automated requests often get a different page from the one you see. Trust Search Console."],
      ["\"Unable to determine ranking\"", "The search engine blocked the request. Use the search link in the result to look yourself."],
      ["My position changes all day", "That is normal. Location, device and tests by the search engine all change the order."]
    ],
    faqs: [
      ["How do I find my exact Google position?", "Open Performance in Google Search Console, turn on Average position and filter by the query. It is based on real searches."],
      ["Why do I see a different position from my client?", "Results depend on location, language, device and time."],
      ["How do I check rankings in another country?", "In Search Console, filter the Performance report by country."],
      ["How long does it take to rank?", "Often weeks to months, depending on competition and your site. New pages also need to be crawled first."],
      ["Which matters more, position or clicks?", "Clicks. A lower position for a relevant search can bring more visitors than a top position nobody searches for."]
    ],
    related: ["seo-title-generator", "backlink-checker", "keyword-density-checker", "meta-tag-analyzer"]
  })
};
