import { env } from "../config/env.js";
let hasLoggedOpenAiError = false;
async function openAiText(prompt, options) {
    if (!env.openaiApiKey) {
        return null;
    }
    try {
        const response = await fetch("https://api.openai.com/v1/chat/completions", {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                Authorization: `Bearer ${env.openaiApiKey}`
            },
            body: JSON.stringify({
                model: env.openaiModel,
                temperature: options?.temperature ?? 0.6,
                max_tokens: options?.maxTokens ?? 260,
                messages: [
                    {
                        role: "system",
                        content: "You are an SEO and content optimization expert. Return concise, practical plain text output only."
                    },
                    { role: "user", content: prompt }
                ]
            })
        });
        if (!response.ok) {
            if (!hasLoggedOpenAiError) {
                console.warn(`OpenAI SEO tools request failed with status ${response.status}. Using fallback output.`);
                hasLoggedOpenAiError = true;
            }
            return null;
        }
        const data = (await response.json());
        return data.choices?.[0]?.message?.content?.trim() || null;
    }
    catch {
        if (!hasLoggedOpenAiError) {
            console.warn("OpenAI SEO tools request failed. Using fallback output.");
            hasLoggedOpenAiError = true;
        }
        return null;
    }
}
function toWords(text) {
    return text
        .toLowerCase()
        .replace(/[^a-z0-9\s]/g, " ")
        .split(/\s+/)
        .filter(Boolean);
}
function titleCase(text) {
    return text
        .toLowerCase()
        .split(/\s+/)
        .filter(Boolean)
        .map((word) => word[0].toUpperCase() + word.slice(1))
        .join(" ");
}
function capitalize(word) {
    return word.charAt(0).toUpperCase() + word.slice(1);
}
function sentenceCase(text) {
    const trimmed = text.trim();
    if (!trimmed)
        return "";
    return trimmed.charAt(0).toUpperCase() + trimmed.slice(1).toLowerCase();
}
export const seoContentProcessors = {
    plagiarismChecker: ({ text = "", referenceText = "" }) => {
        const source = String(text || "").trim();
        const ref = String(referenceText || "").trim();
        if (!source) {
            return "Please provide text to check plagiarism.";
        }
        const sourceSentences = source.split(/[.!?]+/).map((s) => s.trim()).filter((s) => s.length > 12);
        if (!ref) {
            const counts = new Map();
            for (const sentence of sourceSentences) {
                counts.set(sentence, (counts.get(sentence) || 0) + 1);
            }
            const duplicateSentences = Array.from(counts.entries()).filter(([, count]) => count > 1);
            const duplicateCount = duplicateSentences.reduce((sum, [, count]) => sum + count - 1, 0);
            const score = sourceSentences.length ? Math.min(100, Math.round((duplicateCount / sourceSentences.length) * 100)) : 0;
            return [
                `Estimated Similarity Score: ${score}%`,
                `Repeated Sentences Detected: ${duplicateSentences.length}`,
                duplicateSentences.length
                    ? `Top Repeated Sentence: ${duplicateSentences[0][0].slice(0, 120)}`
                    : "No significant repeated sentences detected."
            ].join("\n");
        }
        const refSentences = new Set(ref.split(/[.!?]+/).map((s) => s.trim()).filter((s) => s.length > 12));
        const matched = sourceSentences.filter((sentence) => refSentences.has(sentence));
        const similarity = sourceSentences.length ? Math.round((matched.length / sourceSentences.length) * 100) : 0;
        return [
            `Estimated Similarity Score: ${similarity}%`,
            `Matched Sentences: ${matched.length}`,
            matched.length ? `Example Match: ${matched[0].slice(0, 120)}` : "No direct sentence-level match found."
        ].join("\n");
    },
    articleRewriter: async ({ text = "", tone = "professional" }) => {
        const source = String(text || "").trim();
        if (!source)
            return "Please provide article text to rewrite.";
        const ai = await openAiText(`Rewrite the following content in a ${tone} tone. Keep meaning intact, improve clarity, and make it more natural:\n\n${source}`, { maxTokens: 900, temperature: 0.7 });
        if (ai)
            return ai;
        return source
            .replace(/\s+/g, " ")
            .replace(/\bvery\b/gi, "highly")
            .replace(/\bimportant\b/gi, "essential")
            .replace(/\bgood\b/gi, "effective");
    },
    keywordDensityChecker: ({ text = "", keyword = "" }) => {
        const source = String(text || "").trim();
        if (!source)
            return "Please provide text for keyword density analysis.";
        const words = toWords(source);
        const total = words.length || 1;
        if (keyword) {
            const key = String(keyword).toLowerCase().trim();
            const count = words.filter((w) => w === key).length;
            const density = ((count / total) * 100).toFixed(2);
            return `Keyword: ${key}\nCount: ${count}\nTotal Words: ${total}\nDensity: ${density}%`;
        }
        const counts = new Map();
        for (const word of words) {
            if (word.length < 3)
                continue;
            counts.set(word, (counts.get(word) || 0) + 1);
        }
        const top = Array.from(counts.entries())
            .sort((a, b) => b[1] - a[1])
            .slice(0, 12)
            .map(([word, count]) => `${word}: ${((count / total) * 100).toFixed(2)}% (${count})`)
            .join("\n");
        return `Total Words: ${total}\nTop Keyword Density:\n${top}`;
    },
    metaTagGenerator: ({ title = "", description = "", keywords = "", url = "" }) => {
        const safeTitle = String(title || "Untitled Page").trim();
        const safeDescription = String(description || "").trim();
        const safeKeywords = String(keywords || "").trim();
        const safeUrl = String(url || "https://example.com").trim();
        return [
            `<title>${safeTitle}</title>`,
            `<meta name="description" content="${safeDescription}" />`,
            `<meta name="keywords" content="${safeKeywords}" />`,
            `<link rel="canonical" href="${safeUrl}" />`,
            `<meta property="og:title" content="${safeTitle}" />`,
            `<meta property="og:description" content="${safeDescription}" />`,
            `<meta property="og:url" content="${safeUrl}" />`
        ].join("\n");
    },
    metaTagAnalyzer: ({ html = "" }) => {
        const source = String(html || "");
        if (!source.trim())
            return "Please provide HTML/meta tags to analyze.";
        const checks = {
            title: /<title>.*<\/title>/i.test(source),
            description: /<meta\s+name=["']description["']/i.test(source),
            keywords: /<meta\s+name=["']keywords["']/i.test(source),
            canonical: /<link\s+rel=["']canonical["']/i.test(source),
            ogTitle: /<meta\s+property=["']og:title["']/i.test(source),
            ogDescription: /<meta\s+property=["']og:description["']/i.test(source)
        };
        const score = Math.round((Object.values(checks).filter(Boolean).length / Object.keys(checks).length) * 100);
        return [
            `Meta SEO Score: ${score}/100`,
            `Title Tag: ${checks.title ? "Present" : "Missing"}`,
            `Meta Description: ${checks.description ? "Present" : "Missing"}`,
            `Meta Keywords: ${checks.keywords ? "Present" : "Missing"}`,
            `Canonical URL: ${checks.canonical ? "Present" : "Missing"}`,
            `OpenGraph Title: ${checks.ogTitle ? "Present" : "Missing"}`,
            `OpenGraph Description: ${checks.ogDescription ? "Present" : "Missing"}`
        ].join("\n");
    },
    wordCounter: ({ text = "" }) => {
        const source = String(text || "");
        const words = source.trim() ? source.trim().split(/\s+/).length : 0;
        const chars = source.length;
        const charsNoSpaces = source.replace(/\s/g, "").length;
        const sentences = source.split(/[.!?]+/).map((s) => s.trim()).filter(Boolean).length;
        const paragraphs = source.split(/\n{2,}/).map((p) => p.trim()).filter(Boolean).length;
        const readMinutes = Math.max(1, Math.ceil(words / 200));
        return [
            `Words: ${words}`,
            `Characters: ${chars}`,
            `Characters (No Spaces): ${charsNoSpaces}`,
            `Sentences: ${sentences}`,
            `Paragraphs: ${paragraphs}`,
            `Estimated Read Time: ${readMinutes} min`
        ].join("\n");
    },
    textCaseConverter: ({ text = "", mode = "title" }) => {
        const source = String(text || "");
        const normalizedMode = String(mode || "title").toLowerCase();
        if (normalizedMode === "upper")
            return source.toUpperCase();
        if (normalizedMode === "lower")
            return source.toLowerCase();
        if (normalizedMode === "sentence")
            return source.split(/\n/).map(sentenceCase).join("\n");
        if (normalizedMode === "camel") {
            const words = source.toLowerCase().split(/[^a-z0-9]+/i).filter(Boolean);
            return words
                .map((w, i) => (i === 0 ? w : capitalize(w)))
                .join("");
        }
        if (normalizedMode === "pascal") {
            return source
                .toLowerCase()
                .split(/[^a-z0-9]+/i)
                .filter(Boolean)
                .map((w) => capitalize(w))
                .join("");
        }
        return source.split(/\n/).map(titleCase).join("\n");
    },
    grammarChecker: async ({ text = "" }) => {
        const source = String(text || "").trim();
        if (!source)
            return "Please provide text to check grammar.";
        const ai = await openAiText(`Correct grammar, punctuation, and sentence structure in the text below. Return only corrected text:\n\n${source}`, { maxTokens: 700, temperature: 0.2 });
        if (ai)
            return ai;
        return source
            .replace(/\s+/g, " ")
            .replace(/\s([,.!?])/g, "$1")
            .replace(/(^|[.!?]\s+)([a-z])/g, (_m, p1, p2) => `${p1}${p2.toUpperCase()}`);
    },
    paraphrasingTool: async ({ text = "", mode = "standard" }) => {
        const source = String(text || "").trim();
        if (!source)
            return "Please provide text to paraphrase.";
        const ai = await openAiText(`Paraphrase this text in ${mode} mode. Keep original meaning, improve flow, and keep it natural:\n\n${source}`, { maxTokens: 800, temperature: 0.75 });
        if (ai)
            return ai;
        return source
            .replace(/\bimportant\b/gi, "crucial")
            .replace(/\bshow\b/gi, "demonstrate")
            .replace(/\bhelp\b/gi, "assist")
            .replace(/\buse\b/gi, "utilize");
    },
    seoTitleGenerator: async ({ keyword = "", intent = "informational" }) => {
        const key = String(keyword || "").trim();
        const userIntent = String(intent || "informational").trim();
        if (!key)
            return "Please provide a target keyword.";
        const ai = await openAiText(`Generate 10 SEO-friendly page/blog titles for keyword: "${key}" with intent "${userIntent}".\n` +
            "Rules: each title 50-60 chars, high CTR, natural language. Return one title per line.", { maxTokens: 260, temperature: 0.8 });
        if (ai)
            return ai;
        return [
            `${titleCase(key)}: Complete Guide for ${new Date().getFullYear()}`,
            `Best ${titleCase(key)} Strategies That Actually Work`,
            `How to Improve ${titleCase(key)} Step by Step`,
            `${titleCase(key)} Tips for Faster Growth`,
            `Top ${titleCase(key)} Mistakes to Avoid`,
            `${titleCase(key)} Checklist for Beginners`,
            `Advanced ${titleCase(key)} Techniques You Should Try`,
            `${titleCase(key)} Best Practices for Better Results`,
            `${titleCase(key)} Optimization Guide for Higher Rankings`,
            `What Is ${titleCase(key)} and Why It Matters`
        ].join("\n");
    }
};
