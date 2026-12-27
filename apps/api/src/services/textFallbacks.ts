/**
 * Rule-based text helpers used when the AI service is not available.
 * They only make changes that are safe without understanding the text.
 */

const matchCase = (original: string, replacement: string) =>
  /^[A-Z]/.test(original) ? replacement.charAt(0).toUpperCase() + replacement.slice(1) : replacement;

function replaceWords(text: string, replacements: Record<string, string>) {
  const keys = Object.keys(replacements).sort((a, b) => b.length - a.length);
  // Quoted text is somebody else's wording, and a hyphen or apostrophe means a different word.
  const pattern = new RegExp(`(?<![\\w'’-])(?:${keys.join("|")})(?![\\w'’-])`, "gi");
  return text
    .split(/("[^"\n]*"|“[^”\n]*”)/)
    .map((part, index) => (index % 2 ? part : part.replace(pattern, (word) => matchCase(word, replacements[word.toLowerCase()]))))
    .join("");
}

const spelling: Record<string, string> = {
  dont: "don't", doesnt: "doesn't", didnt: "didn't", isnt: "isn't", arent: "aren't", wasnt: "wasn't", werent: "weren't",
  havent: "haven't", hasnt: "hasn't", hadnt: "hadn't", wouldnt: "wouldn't", couldnt: "couldn't", shouldnt: "shouldn't",
  cant: "can't", wont: "won't", im: "I'm", ive: "I've", youre: "you're", theyre: "they're", thats: "that's", whats: "what's",
  teh: "the", recieve: "receive", recieved: "received", seperate: "separate", definately: "definitely", occured: "occurred",
  untill: "until", wich: "which", becuase: "because", beleive: "believe", freind: "friend", tommorow: "tomorrow",
  tomorow: "tomorrow", adress: "address", goverment: "government", enviroment: "environment", neccessary: "necessary",
  accomodate: "accommodate", grammer: "grammar", writting: "writing", begining: "beginning", alot: "a lot",
  "could of": "could have", "should of": "should have", "would of": "would have"
};

const thirdPerson: Record<string, string> = {
  go: "goes", do: "does", have: "has", like: "likes", want: "wants", need: "needs", work: "works", help: "helps",
  make: "makes", know: "knows", say: "says", think: "thinks", live: "lives", play: "plays", look: "looks",
  "don't": "doesn't", are: "is", were: "was"
};

export function fixGrammar(source: string) {
  let text = source
    .replace(/[ \t]+/g, " ")
    .replace(/ *\n */g, "\n")
    .replace(/ +([,.!?;:])(?=\s|$)/g, "$1")
    .replace(/,(?=[A-Za-z])/g, ", ");
  text = replaceWords(text, spelling);
  text = text
    .replace(/(?<![\w'’.-])i(?=\s|'(?:m|ve|ll|d)\b)(?!\.e)/g, "I")
    .replace(/\b(the|a|an|to|of|and|in|is|for|with)( \1\b)+/gi, "$1")
    // Letters such as "plan a or b" and words that start with a consonant sound ("a one-off") stay as they are.
    .replace(/\b(a) (?=(?!(?:one|once|euro|also|into|onto|over|only)[a-z]*\b)[aeio][a-z]{3,})/gi, (_match, article: string) => `${article}n `);
  // Only at the start of a sentence: in "Did he go" or "to help him make" the base form is right.
  text = text.replace(
    /(^|[.!?]\s+|\n)(he|she|it) (go|do|have|like|want|need|work|help|make|know|say|think|live|play|look|don't|are|were)\b/gi,
    (_match, before: string, subject: string, verb: string) => `${before}${subject} ${thirdPerson[verb.toLowerCase()]}`
  );
  return text.replace(/(^|(?<!\b(?:e\.g|i\.e|etc|vs|approx|no|mr|mrs|ms|dr))[.!?]\s+|\n)([a-z])(?!\.)/gi, (_match, before: string, letter: string) => before + letter.toUpperCase());
}

const commonRewording: Record<string, string> = {
  "in order to": "to", "due to the fact that": "because", "at this point in time": "now", "a large number of": "many",
  "in the event that": "if", "with regard to": "about", "for the purpose of": "for", "in addition": "also",
  "as well as": "and", therefore: "so", "for example": "for instance",
  "very important": "essential", "a lot of": "many"
};

const formalRewording: Record<string, string> = {
  "a lot of": "a great deal of", "very important": "essential", "for example": "for instance", "such as": "including",
  also: "additionally", "find out": "determine", "look at": "examine", "set up": "establish",
  "get rid of": "eliminate", "point out": "indicate", "deal with": "address", "so that": "in order that",
  "don't": "do not", "doesn't": "does not", "didn't": "did not", "can't": "cannot", "won't": "will not", "isn't": "is not",
  "aren't": "are not", "wasn't": "was not", "it's": "it is", "i'm": "I am", "you're": "you are", "we're": "we are",
  "they're": "they are", help: "assist", buy: "purchase", enough: "sufficient"
};

const casualRewording: Record<string, string> = {
  ...commonRewording,
  "do not": "don't", "does not": "doesn't", "did not": "didn't", cannot: "can't", "will not": "won't", "is not": "isn't",
  "are not": "aren't", "it is": "it's", "you are": "you're", "we are": "we're", "they are": "they're",
  assist: "help", purchase: "buy", obtain: "get", require: "need", requires: "needs", utilize: "use", utilise: "use",
  additional: "more", numerous: "many", commence: "start", sufficient: "enough", regarding: "about", additionally: "also"
};

const toneMap: Record<string, Record<string, string>> = {
  professional: formalRewording,
  formal: formalRewording,
  persuasive: { ...commonRewording, good: "excellent", important: "essential" },
  casual: casualRewording,
  fluency: casualRewording,
  creative: { ...commonRewording, show: "reveal", shows: "reveals", important: "vital", many: "countless", difficult: "tough" },
  educational: commonRewording,
  standard: commonRewording
};

export function rewordText(source: string, style: string) {
  const cleaned = source.replace(/[ \t]+/g, " ");
  const result = fixGrammar(replaceWords(cleaned, toneMap[style.toLowerCase()] || commonRewording));
  if (result === cleaned) {
    return "We could not reword this text right now. The AI service is not available, and the basic word list found nothing to change. Please try again later.";
  }
  return result;
}

const pick = <T,>(items: T[]) => items[Math.floor(Math.random() * items.length)];
const upperFirst = (value: string) => value.charAt(0).toUpperCase() + value.slice(1);

export function buildInstagramBio(name: string, niche: string, tone: string, cta: string) {
  const topic = upperFirst(niche);
  const lines: Record<string, string[]> = {
    professional: ["Clear work. Reliable results.", "Quality work, delivered on time."],
    friendly: ["Glad you stopped by!", "Come say hi, I reply to everyone."],
    minimal: ["Less noise. More work.", "Simple. Honest. Done well."],
    bold: ["No shortcuts. Just great work.", "Made to stand out."],
    creator: ["New posts every week.", "Behind the scenes and finished work."]
  };
  const heading = name ? `${name} | ${topic}` : topic;
  const action = upperFirst(cta.replace(/^dm\b/i, "DM"));
  const full = [heading, pick(lines[tone.toLowerCase()] || lines.professional), action].join("\n");
  // Instagram allows 150 characters.
  return full.length <= 150 ? full : [topic, action].join("\n").slice(0, 150);
}

export function buildInstagramCaption(topic: string, tone: string, audience: string, cta: string) {
  const subject = upperFirst(topic);
  const openers: Record<string, string[]> = {
    engaging: [`${subject}: what would you add?`, `Let's talk about ${topic}.`],
    casual: [`${subject}, and that's the whole mood.`, `Just a little ${topic} for your feed.`],
    professional: [`A closer look at ${topic}.`, `${subject}, explained in one post.`],
    funny: [`${subject}: because sleep is overrated.`, `My plans today: ${topic}. My plans tomorrow: also ${topic}.`],
    motivational: [`${subject}: one small step at a time.`, `Your sign to start today: ${topic}.`],
    luxury: [`${subject}, in every detail.`, `Quiet moments. ${subject}.`]
  };
  const action: Record<string, string> = {
    "follow for more": "Follow for more.",
    "comment below": "Tell me what you think in the comments.",
    "save this post": "Save this post for later.",
    "share with friends": "Send this to a friend who would like it.",
    "dm me": "Questions? Send me a DM."
  };
  const tag = topic.toLowerCase().replace(/[^\p{L}\p{N}]/gu, "");
  return [
    pick(openers[tone.toLowerCase()] || openers.engaging),
    ...(audience ? [`This one is for ${audience}.`] : []),
    action[cta.toLowerCase()] || `${upperFirst(cta)}.`,
    [tag && `#${tag}`, "#instagood", "#instadaily"].filter(Boolean).join(" ")
  ].join("\n");
}
