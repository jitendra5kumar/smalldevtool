import QRCode from "qrcode";
import { env } from "../config/env.js";
import { seoContentProcessors } from "./seoContentProcessors.js";
import { utilityProcessors } from "./utilityProcessors.js";
import { imageProcessors } from "./imageProcessors.js";
function randomFrom(items) {
    return items[Math.floor(Math.random() * items.length)];
}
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
                temperature: options?.temperature ?? 0.8,
                max_tokens: options?.maxTokens ?? 160,
                messages: [
                    {
                        role: "system",
                        content: "You are an expert growth copywriter for creator and social media tools. Return clean plain text only, no markdown, no numbering unless requested."
                    },
                    { role: "user", content: prompt }
                ]
            })
        });
        if (!response.ok) {
            if (!hasLoggedOpenAiError) {
                console.warn(`OpenAI request failed with status ${response.status}. Falling back to local generator.`);
                hasLoggedOpenAiError = true;
            }
            return null;
        }
        const data = (await response.json());
        const text = data.choices?.[0]?.message?.content?.trim();
        return text || null;
    }
    catch {
        if (!hasLoggedOpenAiError) {
            console.warn("OpenAI request failed. Falling back to local generator.");
            hasLoggedOpenAiError = true;
        }
        return null;
    }
}
function extractHashtags(text) {
    const tags = text.match(/#[A-Za-z0-9_]+/g) || [];
    return Array.from(new Set(tags)).join(" ");
}
function cleanGeneratedTitle(text) {
    return text
        .replace(/^\s*[-*\d.)]+\s*/, "")
        .replace(/^"|"$/g, "")
        .replace(/\s+/g, " ")
        .trim();
}
function extractListLines(text, limit = 12) {
    const lines = text
        .split(/\r?\n/)
        .map((line) => line.replace(/^\s*[-*\d.)]+\s*/, "").trim())
        .filter((line) => line.length >= 3);
    return Array.from(new Set(lines)).slice(0, limit);
}
function filterUniqueBrandCandidates(items, limit = 12) {
    const blockedTokens = [
        "google",
        "youtube",
        "instagram",
        "facebook",
        "amazon",
        "netflix",
        "apple",
        "microsoft",
        "meta",
        "labs",
        "AI TOOLS",
        "works",
        "hub",
        "slack",
        "zoom",
        "stripe",
        "figma",
        "notion",
        "discord",
        "github",
        "gitlab",
        "atlassian",
        "adobe",
        "salesforce",
        "oracle",
        "nvidia",
        "tesla",
        "uber",
        "airbnb",
        "spotify",
        "twitter",
        "tiktok",
        "snapchat",
        "pinterest",
        "telegram",
        "whatsapp",
        "skype",
        "dropbox",
        "box",
        "one drive",
        "gdrive",
        "trello",
        "asana",
        "monday",
        "linear",
        "jira",
        "confluence",
        "wiki",
        "email",
        "mail",
        "drive",
        "cloud",
        "ai",
        "app",
        "soft",
        "ware",
        "system",
        "tech",
        "digital",
        "smart",
        "cyber",
        "data",
        "web",
        "net",
        "io",
        "com"
    ];
    const cleaned = items
        .map((name) => name.replace(/[^A-Za-z0-9\s]/g, " ").replace(/\s+/g, " ").trim())
        .filter((name) => name.length >= 4 && name.length <= 28)
        .filter((name) => {
        const lower = name.toLowerCase();
        return !blockedTokens.some((token) => lower.includes(token));
    });
    return Array.from(new Set(cleaned)).slice(0, limit);
}
function createCoinedName(seed) {
    const cleaned = seed.toLowerCase().replace(/[^a-z0-9]/g, "");
    const core = cleaned.slice(0, 4) || "nova";
    const prefixes = ["zy", "qa", "lu", "ve", "xo", "ni", "ka", "tri", "or", "el"];
    const infixes = ["ra", "li", "vo", "ta", "ne", "zu", "mi", "xo", "ri", "ae"];
    const suffixes = ["ly", "za", "io", "ra", "va", "lo", "on", "iq", "ix", "ro"];
    return `${randomFrom(prefixes)}${core}${randomFrom(infixes)}${randomFrom(suffixes)}`;
}
function capitalize(word) {
    return word.charAt(0).toUpperCase() + word.slice(1);
}
function createUniqSeedFragments(seedText) {
    const source = (seedText.toLowerCase().replace(/[^a-z0-9]/g, "") || "brandseed").slice(0, 10);
    const letters = source.padEnd(10, "x");
    return [
        `${letters.slice(0, 2)}${letters.slice(-1)}`,
        `${letters.slice(2, 4)}${letters.slice(-2, -1)}`,
        `${letters.slice(4, 6)}${letters.slice(0, 1)}`,
        `${letters.slice(6, 8)}${letters.slice(1, 2)}`
    ].map((item) => item.replace(/[^a-z]/g, "a"));
}
function qualityScore(name) {
    const n = name.toLowerCase().replace(/\s+/g, "");
    const vowels = (n.match(/[aeiou]/g) || []).length;
    const vowelRatio = vowels / Math.max(n.length, 1);
    const hasLongConsonantCluster = /[bcdfghjklmnpqrstvwxyz]{4,}/.test(n);
    const hasDigits = /\d/.test(n);
    let score = 100;
    if (n.length < 5 || n.length > 16)
        score -= 20;
    if (vowelRatio < 0.28 || vowelRatio > 0.62)
        score -= 18;
    if (hasLongConsonantCluster)
        score -= 25;
    if (hasDigits)
        score -= 15;
    return score;
}
function generatePremiumFallbackNames(root, keywordRoot, tone, count = 12) {
    const startPool = ["Ve", "No", "Lu", "El", "Sa", "Ro", "Ka", "Mi", "Zo", "Or", "Vi", "Ne", "Ae"];
    const middlePool = ["la", "ro", "ni", "va", "lo", "mi", "ra", "ti", "se", "do", "fi", "no"];
    const toneEndings = {
        premium: ["ora", "via", "elle", "ique", "ara", "enzo"],
        modern: ["iq", "ly", "io", "zo", "on", "ra"],
        playful: ["pop", "ly", "roo", "za", "bo", "mo"],
        minimal: ["io", "on", "ra", "lo", "na", "vi"],
        professional: ["core", "line", "works", "flow", "point", "grid"],
        bold: ["forge", "pulse", "spark", "axis", "storm", "drive"],
        "global startup": ["io", "ia", "ora", "exa", "ero", "aro", "una", "ivo"]
    };
    const endings = toneEndings[tone] || ["ora", "io", "ra", "lo", "on", "ly"];
    const cleanRoot = (keywordRoot || root || "brand").replace(/[^a-z]/g, "").slice(0, 3) || "bra";
    const names = Array.from({ length: count * 2 }, () => {
        const first = randomFrom(startPool);
        const mid = randomFrom(middlePool);
        const end = randomFrom(endings);
        if (Math.random() > 0.5) {
            return `${first}${cleanRoot}${end}`;
        }
        return `${first}${mid}${end}`;
    }).map((name) => capitalize(name));
    return Array.from(new Set(names)).slice(0, count);
}
function generateGlobalStartupFallbackNames(seedA, seedB, count = 16) {
    const starts = ["Ve", "Ze", "No", "Lu", "El", "Or", "Ka", "Mi", "Sa", "Ro", "Ti", "Vi"];
    const mids = ["na", "ra", "lo", "vi", "xo", "ne", "li", "za", "ri", "vo", "ta", "mi"];
    const ends = ["a", "io", "ia", "o", "ra", "ro", "na", "va", "on", "ly"];
    const seed = (seedA || seedB || "brand").replace(/[^a-z]/gi, "").toLowerCase().slice(0, 2);
    const names = Array.from({ length: count * 2 }, () => {
        const a = randomFrom(starts);
        const b = randomFrom(mids);
        const c = randomFrom(ends);
        if (Math.random() > 0.5) {
            return `${a}${seed}${c}`;
        }
        return `${a}${b}${c}`;
    }).map((name) => capitalize(name));
    return Array.from(new Set(names)).slice(0, count);
}
function normalizeTone(tone) {
    return tone.toLowerCase().replace(/[_-]+/g, " ").replace(/\s+/g, " ").trim();
}
function clamp(value, min, max) {
    return Math.min(max, Math.max(min, value));
}
function normalizeHexColor(input) {
    const raw = String(input || "").trim().replace(/^#/, "");
    if (!raw)
        return null;
    if (/^[0-9a-fA-F]{3}$/.test(raw)) {
        const expanded = raw
            .split("")
            .map((char) => `${char}${char}`)
            .join("");
        return `#${expanded.toUpperCase()}`;
    }
    if (/^[0-9a-fA-F]{6}$/.test(raw)) {
        return `#${raw.toUpperCase()}`;
    }
    return null;
}
function hexToRgb(hex) {
    const normalized = (normalizeHexColor(hex) || "#F97316").slice(1);
    const r = parseInt(normalized.slice(0, 2), 16);
    const g = parseInt(normalized.slice(2, 4), 16);
    const b = parseInt(normalized.slice(4, 6), 16);
    return [r, g, b];
}
function rgbToHex(r, g, b) {
    const toHex = (value) => clamp(Math.round(value), 0, 255).toString(16).padStart(2, "0").toUpperCase();
    return `#${toHex(r)}${toHex(g)}${toHex(b)}`;
}
function rgbToHsl(r, g, b) {
    const rn = r / 255;
    const gn = g / 255;
    const bn = b / 255;
    const max = Math.max(rn, gn, bn);
    const min = Math.min(rn, gn, bn);
    const delta = max - min;
    let h = 0;
    const l = (max + min) / 2;
    const s = delta === 0 ? 0 : delta / (1 - Math.abs(2 * l - 1));
    if (delta !== 0) {
        if (max === rn) {
            h = 60 * (((gn - bn) / delta) % 6);
        }
        else if (max === gn) {
            h = 60 * ((bn - rn) / delta + 2);
        }
        else {
            h = 60 * ((rn - gn) / delta + 4);
        }
    }
    if (h < 0)
        h += 360;
    return [h, s, l];
}
function hslToRgb(h, s, l) {
    const hue = ((h % 360) + 360) % 360;
    const sat = clamp(s, 0, 1);
    const light = clamp(l, 0, 1);
    const c = (1 - Math.abs(2 * light - 1)) * sat;
    const x = c * (1 - Math.abs(((hue / 60) % 2) - 1));
    const m = light - c / 2;
    let rp = 0;
    let gp = 0;
    let bp = 0;
    if (hue < 60) {
        rp = c;
        gp = x;
    }
    else if (hue < 120) {
        rp = x;
        gp = c;
    }
    else if (hue < 180) {
        gp = c;
        bp = x;
    }
    else if (hue < 240) {
        gp = x;
        bp = c;
    }
    else if (hue < 300) {
        rp = x;
        bp = c;
    }
    else {
        rp = c;
        bp = x;
    }
    return [
        Math.round((rp + m) * 255),
        Math.round((gp + m) * 255),
        Math.round((bp + m) * 255)
    ];
}
function hslToHex(h, s, l) {
    const [r, g, b] = hslToRgb(h, s, l);
    return rgbToHex(r, g, b);
}
const namedSeedColors = {
    blue: "#2563EB",
    sky: "#0EA5E9",
    cyan: "#0891B2",
    teal: "#0F766E",
    green: "#16A34A",
    lime: "#65A30D",
    yellow: "#CA8A04",
    amber: "#D97706",
    orange: "#EA580C",
    red: "#DC2626",
    rose: "#E11D48",
    pink: "#DB2777",
    purple: "#7E22CE",
    violet: "#6D28D9",
    indigo: "#4F46E5",
    brown: "#92400E",
    black: "#111827",
    white: "#F8FAFC",
    gray: "#6B7280",
    grey: "#6B7280"
};
function resolveBaseColor(seed) {
    const rawSeed = String(seed || "").trim();
    if (!rawSeed) {
        return hslToHex(Math.random() * 360, 0.72, 0.54);
    }
    const normalizedHex = normalizeHexColor(rawSeed);
    if (normalizedHex) {
        return normalizedHex;
    }
    const lowered = rawSeed.toLowerCase();
    const keywordMatch = Object.entries(namedSeedColors).find(([keyword]) => lowered.includes(keyword));
    if (keywordMatch) {
        return keywordMatch[1];
    }
    let hash = 0;
    for (let i = 0; i < lowered.length; i += 1) {
        hash = (hash << 5) - hash + lowered.charCodeAt(i);
        hash |= 0;
    }
    const absHash = Math.abs(hash);
    const hue = absHash % 360;
    const saturation = 0.58 + ((absHash >> 3) % 22) / 100;
    const lightness = 0.42 + ((absHash >> 5) % 18) / 100;
    return hslToHex(hue, clamp(saturation, 0.55, 0.85), clamp(lightness, 0.4, 0.65));
}
function buildPaletteFromSeed(seed) {
    const base = resolveBaseColor(seed);
    const [r, g, b] = hexToRgb(base);
    const [h, s, l] = rgbToHsl(r, g, b);
    const accent = hslToHex(h + 28, clamp(s * 0.92, 0.22, 0.95), clamp(l * 0.78, 0.2, 0.55));
    const warmHighlight = hslToHex(h - 36, clamp(s * 1.08, 0.3, 0.98), clamp(l + 0.08, 0.35, 0.72));
    const darkNeutral = hslToHex(h + 190, clamp(s * 0.35, 0.08, 0.32), clamp(l * 0.22, 0.08, 0.2));
    const lightNeutral = hslToHex(h + 8, clamp(s * 0.14, 0.04, 0.16), clamp(0.97 - l * 0.05, 0.92, 0.98));
    return [base, accent, warmHighlight, darkNeutral, lightNeutral];
}
export const processors = {
    youtubeTitle: async ({ topic, tone = "engaging" }) => {
        const safeTopic = String(topic || "").trim();
        const safeTone = String(tone || "engaging").trim();
        const titlePrompt = [
            "You are a senior YouTube growth strategist.",
            `Topic: \"${safeTopic}\"`,
            `Tone: \"${safeTone}\"`,
            "Task: Generate exactly ONE strong YouTube title.",
            "Rules:",
            "- Keep it between 48 and 68 characters.",
            "- Make it curiosity-driven but not clickbait spam.",
            "- Add one clear benefit/outcome.",
            "- Use natural human wording (no robotic phrasing).",
            "- No emojis.",
            "- No quotes.",
            "- No numbering or bullet points.",
            "- Return only the final title text."
        ].join("\n");
        const aiTitle = await openAiText(titlePrompt, { maxTokens: 90, temperature: 0.75 });
        if (aiTitle) {
            const cleaned = cleanGeneratedTitle(aiTitle);
            if (cleaned.length >= 24) {
                return cleaned;
            }
        }
        const templates = [
            `Top 10 ${safeTopic} Tips You Must Know`,
            `How to Master ${safeTopic} in 2026`,
            `${safeTopic}: The Ultimate ${safeTone} Guide`,
            `Why Everyone Is Talking About ${safeTopic}`
        ];
        return cleanGeneratedTitle(randomFrom(templates));
    },
    youtubeTags: async ({ topic }) => {
        const rawTopic = String(topic || "").trim();
        const aiTags = await openAiText(`Generate 15 SEO-friendly YouTube hashtags for topic: "${rawTopic}".\n` +
            "Rules: output in one line, each tag must start with #, no commas, no array, no numbering.", { maxTokens: 180, temperature: 0.85 });
        if (aiTags) {
            const cleaned = extractHashtags(aiTags);
            if (cleaned)
                return cleaned;
        }
        const safeTopic = rawTopic || "content";
        const words = safeTopic
            .toLowerCase()
            .replace(/[^a-z0-9\s]/gi, " ")
            .split(/\s+/)
            .filter(Boolean)
            .slice(0, 4);
        const base = words.join("") || "content";
        const longBase = words.length > 1 ? words.join("") : "";
        const candidates = [
            base,
            longBase,
            `${base}tips`,
            `${base}tutorial`,
            `${base}guide`,
            `${base}shorts`,
            `${base}viral`,
            `${base}2026`,
            "youtubetags",
            "youtubeshorts",
            "viralvideo",
            "contentcreator"
        ].filter(Boolean);
        const uniqueTags = Array.from(new Set(candidates))
            .map((tag) => tag.replace(/[^a-z0-9]/gi, "").toLowerCase())
            .filter((tag) => tag.length >= 3)
            .slice(0, 12)
            .map((tag) => `#${tag}`);
        return uniqueTags.join(" ");
    },
    password: ({ length = 16 }) => {
        const size = Math.min(Math.max(Number(length), 8), 64);
        const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*()";
        return Array.from({ length: size }, () => chars[Math.floor(Math.random() * chars.length)]).join("");
    },
    qrcode: async ({ text }) => QRCode.toDataURL(String(text || "")),
    jsonFormatter: ({ json }) => JSON.stringify(JSON.parse(String(json)), null, 2),
    base64: ({ text, mode }) => {
        if (mode === "decode")
            return Buffer.from(String(text), "base64").toString("utf-8");
        return Buffer.from(String(text), "utf-8").toString("base64");
    },
    randomName: ({ count = 5 }) => {
        const firstNames = ["Ava", "Liam", "Noah", "Mia", "Aria", "Ethan", "Lucas", "Emma"];
        const lastNames = ["Parker", "Cole", "Sharma", "Carter", "Davis", "Khan", "Patel", "Brown"];
        const total = Math.min(Math.max(Number(count), 1), 20);
        return Array.from({ length: total }, () => `${randomFrom(firstNames)} ${randomFrom(lastNames)}`);
    },
    fakeAddress: ({ country = "US" }) => {
        const streetNumbers = Math.floor(Math.random() * 8999) + 100;
        const streetNames = ["Maple", "Oak", "Cedar", "Pine", "Lakeview", "Sunset", "River", "Hill"];
        const streetTypes = ["St", "Ave", "Blvd", "Rd", "Lane", "Drive"];
        const citiesByCountry = {
            US: ["Austin", "Seattle", "Denver", "Chicago", "Phoenix", "Nashville"],
            IN: ["Mumbai", "Pune", "Delhi", "Jaipur", "Bengaluru", "Ahmedabad"],
            UK: ["London", "Manchester", "Leeds", "Liverpool", "Bristol", "Birmingham"],
            CA: ["Toronto", "Vancouver", "Calgary", "Ottawa", "Montreal", "Edmonton"]
        };
        const normalizedCountry = String(country || "US").trim().toUpperCase();
        const cities = citiesByCountry[normalizedCountry] || ["Springfield", "Riverton", "Greenville", "Fairview"];
        const postalCode = String(Math.floor(Math.random() * 900000) + 100000);
        return `${streetNumbers} ${randomFrom(streetNames)} ${randomFrom(streetTypes)}, ${randomFrom(cities)}, ${normalizedCountry} ${postalCode}`;
    },
    hashtags: async ({ keyword }) => {
        const baseKeyword = String(keyword || "trending").trim();
        const aiTags = await openAiText(`Generate 12 social-media hashtags for keyword: "${baseKeyword}".\n` +
            "Rules: output in one line, each tag starts with #, no commas, no array, no numbering.", { maxTokens: 160, temperature: 0.9 });
        if (aiTags) {
            const cleaned = extractHashtags(aiTags);
            if (cleaned)
                return cleaned;
        }
        const safeKeyword = baseKeyword.replace(/\s+/g, "");
        const normalizedKeyword = baseKeyword
            .toLowerCase()
            .replace(/[^a-z0-9\s]/g, " ")
            .replace(/\s+/g, " ")
            .trim();
        const keywordParts = normalizedKeyword
            ? normalizedKeyword.split(" ").filter((part) => part.length > 1)
            : [];
        const primaryPart = keywordParts[0] || "topic";
        const modifierPool = [
            "Tips",
            "Ideas",
            "Tricks",
            "Guide",
            "Hacks",
            "Shorts",
            "Reels",
            "Vibes",
            "Challenge",
            "Inspiration"
        ];
        const audiencePool = [
            "ForBeginners",
            "ForCreators",
            "ForYou",
            "Daily",
            "Now",
            "Trending",
            "Viral",
            "MustTry",
            "Growth"
        ];
        const shuffledModifiers = [...modifierPool].sort(() => Math.random() - 0.5).slice(0, 2);
        const shuffledAudience = [...audiencePool].sort(() => Math.random() - 0.5).slice(0, 2);
        const year = String(new Date().getFullYear());
        const tags = [
            `#${safeKeyword}`,
            `#${safeKeyword}${shuffledModifiers[0]}`,
            `#${primaryPart}${shuffledModifiers[1]}`,
            `#${safeKeyword}${year}`,
            `#${safeKeyword}${shuffledAudience[0]}`,
            `#${primaryPart}${shuffledAudience[1]}`
        ];
        return Array.from(new Set(tags)).join(" ");
    },
    instagramCaption: async ({ topic, tone = "engaging", audience = "", cta = "follow for more" }) => {
        const safeTopic = String(topic || "").trim();
        const safeTone = String(tone || "engaging").trim();
        const safeAudience = String(audience || "").trim();
        const safeCta = String(cta || "follow for more").trim();
        const aiCaption = await openAiText([
            "You are an Instagram growth copywriter.",
            `Topic: \"${safeTopic}\"`,
            `Tone: \"${safeTone}\"`,
            `Audience: \"${safeAudience || "general audience"}\"`,
            `CTA: \"${safeCta}\"`,
            "Task: Generate exactly one Instagram caption.",
            "Rules:",
            "- 2 to 4 short lines.",
            "- Add a human hook in first line.",
            "- Include CTA naturally in last line.",
            "- Keep under 300 characters total.",
            "- Add 3 relevant hashtags at the end.",
            "- Return caption only, no numbering."
        ].join("\n"), { maxTokens: 180, temperature: 0.9 });
        if (aiCaption) {
            const cleaned = aiCaption.trim();
            if (cleaned.length >= 30)
                return cleaned;
        }
        const fallbackHashtags = Array.from(new Set([
            `#${safeTopic.replace(/[^a-z0-9]/gi, "").toLowerCase() || "content"}`,
            "#instagood",
            "#contentcreator"
        ])).join(" ");
        const fallbackLines = [
            `Here is your ${safeTone} take on ${safeTopic}.`,
            safeAudience ? `Made for ${safeAudience}.` : "Made for your audience.",
            `${capitalize(safeCta)}.`,
            fallbackHashtags
        ];
        return fallbackLines.join("\n");
    },
    instagramHashtags: async ({ keyword, niche = "", count = 20 }) => {
        const safeKeyword = String(keyword || "").trim();
        const safeNiche = String(niche || "").trim();
        const total = Math.min(Math.max(Number(count) || 20, 5), 30);
        const aiTags = await openAiText([
            "You are an Instagram hashtag strategist.",
            `Keyword: \"${safeKeyword}\"`,
            `Niche: \"${safeNiche || "general"}\"`,
            `Count: ${total}`,
            "Rules:",
            "- Return only hashtags in one line.",
            "- Every tag must start with #.",
            "- No commas, no numbering.",
            "- Mix broad + niche + intent hashtags."
        ].join("\n"), { maxTokens: 220, temperature: 0.85 });
        if (aiTags) {
            const cleaned = extractHashtags(aiTags)
                .split(/\s+/)
                .filter(Boolean)
                .slice(0, total)
                .join(" ");
            if (cleaned)
                return cleaned;
        }
        const normalized = `${safeKeyword} ${safeNiche}`
            .toLowerCase()
            .replace(/[^a-z0-9\s]/g, " ")
            .split(/\s+/)
            .filter((word) => word.length > 2)
            .slice(0, 5);
        const roots = normalized.length ? normalized : ["content", "creator"];
        const suffixes = ["tips", "daily", "reels", "community", "viral", "inspiration", "growth", "instadaily"];
        const tags = Array.from({ length: total * 2 }, () => {
            const root = randomFrom(roots);
            const suffix = randomFrom(suffixes);
            return `#${(root + suffix).replace(/[^a-z0-9]/g, "")}`;
        });
        return Array.from(new Set([`#${(safeKeyword || "content").replace(/[^a-z0-9]/gi, "").toLowerCase()}`, ...tags]))
            .slice(0, total)
            .join(" ");
    },
    instagramBio: async ({ name = "", niche, tone = "professional", cta = "dm for collab" }) => {
        const safeName = String(name || "").trim();
        const safeNiche = String(niche || "").trim();
        const safeTone = String(tone || "professional").trim();
        const safeCta = String(cta || "dm for collab").trim();
        const aiBio = await openAiText([
            "You write high-converting Instagram bios.",
            `Name: \"${safeName || "not provided"}\"`,
            `Niche: \"${safeNiche}\"`,
            `Tone: \"${safeTone}\"`,
            `CTA: \"${safeCta}\"`,
            "Task: Generate exactly one Instagram bio.",
            "Rules:",
            "- 3 short lines maximum.",
            "- Keep total under 150 characters.",
            "- Add clarity + credibility + CTA.",
            "- Return plain text only."
        ].join("\n"), { maxTokens: 120, temperature: 0.85 });
        if (aiBio) {
            const cleaned = aiBio.trim();
            if (cleaned.length >= 20)
                return cleaned;
        }
        const prefix = safeName ? `${safeName} | ` : "";
        return `${prefix}${safeNiche}\nHelping people with better ${safeNiche.toLowerCase()}\n${capitalize(safeCta)}`;
    },
    businessName: async ({ businessType, keywords = "", tone = "modern" }) => {
        const safeBusinessType = String(businessType || "").trim();
        const safeKeywords = String(keywords || "").trim();
        const safeTone = String(tone || "modern").trim();
        const toneKey = normalizeTone(safeTone);
        const uniquenessSeed = `${safeBusinessType}-${safeKeywords}-${Date.now()}`;
        const uniqueFragments = createUniqSeedFragments(uniquenessSeed);
        const globalStartupRules = [
            "- Focus on globally scalable startup-style names.",
            "- Prefer short one-word names with smooth pronunciation.",
            "- Avoid region-specific words and local slang.",
            "- Avoid awkward consonant-heavy gibberish."
        ];
        const standardRules = [
            "- Keep names easy to pronounce and pleasant to say.",
            "- Use coined/blended naming style where suitable.",
            "- Avoid awkward consonant-heavy gibberish."
        ];
        const toneSpecificRules = toneKey === "global startup" ? globalStartupRules : standardRules;
        const uniqueHint = toneKey === "global startup"
            ? ""
            : `\nUniqueness inspiration fragments (optional, do not force): ${uniqueFragments.join(", ")}`;
        const aiNames = await openAiText([
            "You are an elite brand naming strategist. Your task: create COMPLETELY ORIGINAL, NEVER-BEFORE-SEEN brand names.",
            "These names must be UNIQUE enough that they don't exist in Google search results.",
            "",
            `Business type: \"${safeBusinessType}\"`,
            `Keywords/hints: \"${safeKeywords || "none"}\"`,
            `Brand tone/style: \"${safeTone}\"`,
            "",
            "TASK: Generate exactly 12 PREMIUM, MEMORABLE, COMPLETELY ORIGINAL business names.",
            "Each name must be TOTALLY UNIQUE - something that would NOT appear on Google.",
            "",
            "CHARACTERISTICS of GREAT ORIGINAL names:",
            "✓ COMPLETELY UNIQUE: Not a dictionary word, not an existing brand, not a common phrase",
            "✓ Memorable: Easy to recall, distinctive sound",
            "✓ Pronounceable: Clear phonetics, smooth flow",
            "✓ Short: 1-2 words, ideally 4-12 characters total",
            "✓ Brandable: Works as domain, product, service",
            "✓ Timeless: Won't sound dated in 2030+",
            "",
            "CRITICAL - Names MUST BE INVENTED:",
            "✗ NOT real dictionary words (Slack, Zoom, Spotify are invented, not dictionary words)",
            "✗ NOT existing brand names (must be completely new)",
            "✗ NOT common business words (Tech, Digital, Smart, Cloud, Data, AI, App, etc)",
            "✗ NOT compound of common words (don't just mash 2 real words together)",
            "✗ NOT acronyms that look corporate and generic",
            "✗ AVOID: generic suffixes (Labs, Hub, Works, Tech, Solutions, Platform, Digital, Smart)",
            "✗ AVOID: all numbers, hyphens, special characters",
            "✗ AVOID: hard-to-pronounce coined words (excessive consonant clusters)",
            "✗ AVOID: overused startup patterns (Syn-, Vel-, Quan-, Nex-, -ify, -ly endings on generic roots)",
            "",
            "STRONG EXAMPLES of GOOD ORIGINAL names:",
            "Slack (not 'Team Chat' or 'Work App') - invented word, totally unique",
            "Spotify (not 'Music Streaming') - invented word, smooth sound",
            "Notion (evokes concept but also unique) - distinctive brand",
            "Figma (completely invented) - memorable, short, foreign feel",
            "Aurora, Phantom, Zenith (evocative but not common business names)",
            "",
            "NAMING TECHNIQUES to use:",
            "1. PHONETIC INVENTION: Combine uncommon syllables (Ve-li-um, No-vo-la, Za-eni-a)",
            "2. METAPHOR: Abstract concepts (Aurora, Phantom, Volt) but make it FRESH",
            "3. FOREIGN-INSPIRED: Words that SOUND foreign/exotic but are completely new",
            "4. SOUND BLENDING: Blend 2-3 syllables into smooth flow (not obvious mashup)",
            "",
            uniqueHint,
            "",
            "QUALITY SCORE 8+/10 on:",
            "- Is it 100% original? (no Google results for exact match)",
            "- Phonetic smoothness (vowel/consonant ratio 0.3-0.6)",
            "- Memorability (distinctive, easy to say)",
            "- Professionalism (premium feel, not silly)",
            "- Branding potential (works as domain/logo/service)",
            "- Relevance to ${safeBusinessType} context",
            "",
            "OUTPUT FORMAT:",
            "Return ONLY 12 completely original invented names, one per line.",
            "No numbering, no descriptions, no explanations.",
            "Each name MUST be something that does NOT exist on Google."
        ].filter(Boolean).join("\n"), { maxTokens: 380, temperature: toneKey === "global startup" ? 0.65 : 0.75 });
        if (aiNames) {
            const names = filterUniqueBrandCandidates(extractListLines(aiNames, 20), 24)
                .filter((name) => qualityScore(name) >= 70)
                .sort((a, b) => qualityScore(b) - qualityScore(a))
                .slice(0, 12);
            if (names.length >= 6) {
                return names.join("\n");
            }
        }
        const root = safeBusinessType
            .toLowerCase()
            .replace(/[^a-z0-9\s]/g, " ")
            .split(/\s+/)
            .filter(Boolean)[0] || "brand";
        const keywordRoot = safeKeywords
            .toLowerCase()
            .replace(/[^a-z0-9\s,]/g, " ")
            .split(/[\s,]+/)
            .filter(Boolean)[0] || root;
        const generated = toneKey === "global startup"
            ? generateGlobalStartupFallbackNames(root, keywordRoot, 18)
            : generatePremiumFallbackNames(root, keywordRoot, toneKey, 18);
        return filterUniqueBrandCandidates(generated, 24)
            .filter((name) => qualityScore(name) >= 68)
            .sort((a, b) => qualityScore(b) - qualityScore(a))
            .slice(0, 12)
            .join("\n");
    },
    colorPalette: ({ seed = "" }) => {
        return buildPaletteFromSeed(String(seed || ""));
    },
    ...seoContentProcessors,
    ...utilityProcessors,
    ...imageProcessors
};
