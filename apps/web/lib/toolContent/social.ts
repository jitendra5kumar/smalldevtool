import { defineContent, type ToolSeo } from "./define";

export const socialContent: Record<string, ToolSeo> = {
  "youtube-title-generator": defineContent({
    title: "YouTube Title Generator - Title Ideas by Topic & Tone",
    description: "Generate a YouTube title from your topic and tone. Includes title length advice, before and after examples and tips to test titles.",
    h1: "YouTube Title Generator",
    intro: "Enter your video topic, pick a tone and get a title idea. Run it a few times, choose the best angle and edit it so that it promises exactly what the video shows.",
    keyword: "youtube title generator",
    keywords: ["youtube title ideas", "video title generator", "youtube shorts title", "catchy youtube titles"],
    howTo: "How to generate a YouTube title",
    steps: [
      ["Describe the video", "\"Budget travel in Japan for a week\" works better than \"Japan\"."],
      ["Choose a tone", "Educational for tutorials, humorous for entertainment, bold for opinions."],
      ["Run it several times", "Each run gives one title. Keep the parts you like and combine them."]
    ],
    example: { input: "Topic: budget travel in Japan", output: "How to Master budget travel in Japan in 2026", note: "A better final version after editing: One Week in Japan for $700 (What I Really Spent)." },
    uses: [
      ["New uploads", "Get past the first obvious title."],
      ["Older videos", "Try a new title on a video with many impressions and few clicks."],
      ["Series", "Find a pattern you can repeat for every episode."]
    ],
    limits: ["One title per run.", "Titles come from an AI service. When it is not available, you get a simple template with your topic.", "It does not know search volume or what is trending."],
    fixes: [
      ["The title sounds generic", "Add the result, a number or the audience to your topic and run it again."],
      ["It looks like a template", "The AI service was not available for that run. Use it as a rough idea, or try again later."],
      ["The title is too long", "Move the key words to the front and cut filler such as \"the ultimate\"."]
    ],
    faqs: [
      ["How long can a YouTube title be?", "Up to 100 characters. Only about the first 50 to 60 are visible in many places, so put the important words first."],
      ["Should I put keywords in the title?", "Yes, one natural phrase that viewers would search for. Repeating keywords makes a title worse."],
      ["Are clickbait titles bad?", "Curiosity is fine, but a false promise is not. If viewers leave early, YouTube recommends the video less."],
      ["Can I change a title after publishing?", "Yes, at any time. YouTube also offers title and thumbnail tests to some channels in YouTube Studio."],
      ["Do titles need capitals or emojis?", "No. One emphasised word can help, but all capitals are harder to read."]
    ],
    related: ["youtube-tag-generator", "seo-title-generator", "hashtag-generator", "instagram-caption-generator"]
  }),
  "youtube-tag-generator": defineContent({
    title: "YouTube Tag Generator - Tags & Hashtags by Topic",
    description: "Turn a video topic into a list of tags and hashtags for YouTube. Learn what tags really do, how many to use and what matters more.",
    h1: "YouTube Tag Generator",
    intro: "Enter a topic and get about a dozen tags in hashtag form. Use two or three as hashtags in your description, and add the rest without the # in the tags field.",
    keyword: "youtube tag generator",
    keywords: ["youtube tags", "youtube hashtag generator", "video tags generator", "tags for youtube shorts"],
    howTo: "How to use YouTube tags",
    steps: [
      ["Enter the topic", "Use the words that viewers would type, such as \"sourdough for beginners\"."],
      ["Run the tool", "You get one line of tags that start with #."],
      ["Keep only relevant tags", "Delete anything that does not describe the video."]
    ],
    uses: [
      ["Names that are often misspelled", "Tags help most with spelling variations of a name or topic."],
      ["Hashtags in descriptions", "Up to three can appear above the video title."],
      ["Channels with many videos", "Keep the same terms across a series."]
    ],
    limits: ["Tags come from an AI service. When it is not available, they are built from your topic and common endings.", "Search volume and competition are not shown.", "It cannot read the tags of other videos."],
    fixes: [
      ["General tags such as #viralvideo appear", "Remove them. They say nothing about your video."],
      ["The tags field does not accept the list", "Remove the # signs and separate the tags with commas. The field holds up to 500 characters."],
      ["The hashtags do not show above the title", "Use them in the title or description. If a video has more than 60 hashtags, YouTube ignores all of them."]
    ],
    faqs: [
      ["Do YouTube tags help a video rank?", "Very little. YouTube says that tags play a minimal role, and that title, thumbnail and description matter more. They help mainly with common misspellings."],
      ["How many tags should I use?", "5 to 10 precise ones are plenty."],
      ["What is the difference between tags and hashtags?", "Tags are hidden and set in YouTube Studio. Hashtags are visible links in the title or description."],
      ["Can wrong tags hurt my video?", "Misleading tags break YouTube's policies and can get a video removed."],
      ["Do Shorts need #shorts?", "No. YouTube recognises Shorts by their length and format."]
    ],
    related: ["youtube-title-generator", "hashtag-generator", "instagram-hashtag-generator", "seo-title-generator"]
  }),
  "hashtag-generator": defineContent({
    title: "Hashtag Generator - Hashtags from One Keyword",
    description: "Generate hashtags for TikTok, X, LinkedIn, Facebook or Instagram from a keyword, and see how many hashtags suit each network.",
    h1: "Hashtag Generator for Social Media Posts",
    intro: "Enter a keyword and get a line of hashtags to copy into your post. The list is a starting point: keep the ones that describe your post and drop the rest.",
    keyword: "hashtag generator",
    keywords: ["generate hashtags", "tiktok hashtag generator", "hashtags for linkedin", "free hashtag generator"],
    howTo: "How to generate hashtags",
    steps: [
      ["Enter a specific keyword", "\"Trail running\" gives better tags than \"sport\"."],
      ["Run the tool", "Run it again for other ideas."],
      ["Choose three to five", "Mix one broad tag with a few specific ones."]
    ],
    uses: [
      ["Short videos", "Label the topic of a TikTok or Reel."],
      ["Work posts", "Add a few industry tags on LinkedIn."],
      ["Events", "Find ideas for one tag that everyone can use."]
    ],
    limits: ["Tags come from an AI service. When it is not available, you get about six simple combinations of your keyword.", "It does not show how popular a hashtag is.", "The tags are not adapted to one network."],
    fixes: [
      ["The tags are too general", "Use a more exact keyword, with a place or audience, such as \"vegan lunch Berlin\"."],
      ["A tag looks odd", "Read it aloud before you post. Joined words can say something unintended."],
      ["I need 20 or 30 tags", "Use the Instagram hashtag generator, where you can choose the number."]
    ],
    faqs: [
      ["How many hashtags should I use?", "3 to 5 suits most networks. On X, one or two are enough."],
      ["Do hashtags still increase reach?", "They help platforms understand your topic, but the content itself decides how far a post goes."],
      ["Can I use the same hashtags every time?", "Keep one brand tag and change the others to match each post."],
      ["Can I use numbers and spaces?", "Numbers yes, but not only numbers. Spaces and punctuation end a hashtag."],
      ["Should I write capitals in hashtags?", "Yes, for more than one word. #TrailRunning is easier to read, and screen readers pronounce it properly."]
    ],
    related: ["instagram-hashtag-generator", "youtube-tag-generator", "instagram-caption-generator", "instagram-bio-generator"]
  }),
  "instagram-hashtag-generator": defineContent({
    title: "Instagram Hashtag Generator - 5 to 30 by Niche",
    description: "Create a list of 5 to 30 Instagram hashtags from a keyword and niche, then learn how to choose the few that truly fit your post.",
    h1: "Instagram Hashtag Generator",
    intro: "Enter a keyword and your niche, choose how many hashtags you want and copy the list. Then keep the tags your ideal follower would really look at.",
    keyword: "instagram hashtag generator",
    keywords: ["instagram hashtags", "hashtags for reels", "niche hashtags instagram", "best instagram hashtags"],
    howTo: "How to generate Instagram hashtags",
    steps: [
      ["Enter a keyword and niche", "For example \"latte art\" and \"home barista\"."],
      ["Choose the number", "From 5 to 30. Leave it empty for 20."],
      ["Check them in the app", "Search a tag on Instagram and see if the posts look like yours."]
    ],
    uses: [
      ["Reels and carousels", "Describe the topic of each post."],
      ["Local businesses", "Add your city to the niche to get local ideas."],
      ["Saved tag sets", "Prepare a set for each theme you post about."]
    ],
    limits: ["Tags come from an AI service. When it is not available, your words are combined with common endings such as \"tips\" and \"daily\".", "Post counts and banned tags are not checked.", "Instagram changes how hashtags work and how many it allows, so check the app."],
    fixes: [
      ["Many tags end in \"tips\" or \"viral\"", "The AI service was not available. Delete the weak ones, or try again later."],
      ["Instagram does not accept all my hashtags", "You are over the current limit for one post. Keep the most relevant ones."],
      ["Reach did not improve", "Hashtags only label a post. Work on the first seconds of the Reel and the cover image."]
    ],
    faqs: [
      ["How many hashtags should I use on Instagram?", "Instagram recommends 3 to 5 relevant hashtags. Generate more here, then choose the best few."],
      ["Should hashtags go in the caption or a comment?", "In the caption. Instagram has said that this is where they work for search."],
      ["What are banned hashtags?", "Tags that Instagram hides because of rule-breaking posts. Search the tag in the app: if no recent posts appear, leave it out."],
      ["Are small hashtags better than big ones?", "For small accounts, usually. A post disappears quickly under a tag with millions of posts."],
      ["Do hashtags work on Stories?", "They can be added, but their effect is small. Location and mention stickers are often more useful."]
    ],
    related: ["instagram-caption-generator", "instagram-bio-generator", "hashtag-generator", "username-generator"]
  }),
  "instagram-caption-generator": defineContent({
    title: "Instagram Caption Generator with Call to Action",
    description: "Generate an Instagram caption from your topic, tone and audience, with a call to action and hashtags. See how to make it sound like you.",
    h1: "Instagram Caption Generator",
    intro: "Describe your post, choose a tone and a call to action, and get a short caption with hashtags. Add one personal detail and it is ready to post.",
    keyword: "instagram caption generator",
    keywords: ["caption generator", "captions for instagram", "reel caption ideas", "ai caption generator"],
    howTo: "How to generate an Instagram caption",
    steps: [
      ["Describe the post", "\"Opening day of our bakery\" is better than \"bakery\"."],
      ["Choose tone, audience and call to action", "Pick one action only, such as comment or save."],
      ["Make it yours", "Add a name, a place or a small story that only you can tell."]
    ],
    uses: [
      ["Small businesses", "Announce products, offers and opening hours."],
      ["Creators", "Write the caption for a Reel in less time."],
      ["Planning", "Draft a week of captions in one session."]
    ],
    limits: ["One caption per run.", "Captions come from an AI service. When it is not available, you get a simple template in your chosen tone.", "It cannot see your photo or video."],
    fixes: [
      ["The caption sounds general", "It may be the simple template. Add a detail to the first line, or try again later."],
      ["It sounds like an advert", "Choose the casual tone and delete adjectives such as amazing."],
      ["Line breaks disappear", "Paste the caption directly into the Instagram app, and do not leave a space at the end of a line."]
    ],
    faqs: [
      ["How long can an Instagram caption be?", "Up to 2,200 characters. Only about the first 125 are visible before \"more\", so start with the most interesting part."],
      ["What makes a good first line?", "A clear statement, a question or a number. It should make sense without the rest of the caption."],
      ["Which call to action works best?", "The one that fits the post: save for tips, comment for opinions, send a message for services."],
      ["Should captions contain keywords?", "Yes, naturally. Instagram search reads captions, so name the topic and place in normal words."],
      ["Do I have to say that AI helped?", "Not for ordinary captions in most cases. Check the rules for paid partnerships and in your country."]
    ],
    related: ["instagram-hashtag-generator", "instagram-bio-generator", "hashtag-generator", "word-counter"]
  }),
  "instagram-bio-generator": defineContent({
    title: "Free Instagram Bio Generator - IG Bio Maker & Examples",
    description: "Free Instagram bio generator: enter your niche, tone and call to action to get an IG bio you can edit. With examples for business, creators and personal use.",
    h1: "Instagram Bio Generator - Create an IG Bio for Free",
    intro: "Tell visitors who you are, what they get and what to do next. Enter your niche and a call to action, then trim the result to fit Instagram's 150 characters.",
    keyword: "instagram bio generator",
    keywords: ["ig bio generator", "instagram bio maker", "bio generator for instagram", "instagram bio creator", "aesthetic instagram bio", "short instagram bio"],
    howTo: "How to write an Instagram bio",
    steps: [
      ["Enter your niche or profession", "\"Wedding photographer in Austin\" says more than \"photographer\"."],
      ["Choose a tone and call to action", "Your name is optional."],
      ["Shorten and paste", "Check the length with the word counter if you are close to 150 characters."]
    ],
    example: { input: "Name: Lena, niche: Vegan baking, call to action: follow for tips", output: "Lena | Vegan baking\nGlad you stopped by!\nFollow for tips", note: "Edited version: Lena | Vegan baking without weird ingredients. New recipe every Friday." },
    uses: [
      ["Business profiles", "Say what you sell, where, and how to book."],
      ["Creators", "Explain in one line why someone should follow."],
      ["A new direction", "Update your bio when your topic changes."]
    ],
    limits: ["One bio per run.", "Bios come from an AI service. When it is not available, a short template in your chosen tone is filled with your words.", "The AI aims for 150 characters but can go over, so check the length."],
    fixes: [
      ["The bio is too long", "Remove the name line, because your name already appears above the bio."],
      ["It sounds the same as others", "Replace general words with a fact: a number, a place or a result."],
      ["The link is not clickable", "Links in the bio text do not work. Add them under Edit profile, Links."]
    ],
    faqs: [
      ["What should an Instagram bio include?", "Who you are, what people get from following you, and one action such as book, shop or follow."],
      ["Can you show me IG bio examples?", "Photographer: Weddings in Austin / Booking 2027 / Dates in the link. Shop: Handmade candles / Shipped every Friday / Shop below. Personal: Coffee, trail runs and bad puns / Pune."],
      ["How do I write an aesthetic bio?", "Keep it short, use lowercase and line breaks, and choose one symbol or emoji. For example: slow mornings / film photos / lisbon."],
      ["What is a good attitude bio?", "One confident line in your own words works better than a copied quote. For example: Busy building what I used to daydream about."],
      ["Do keywords in the bio help people find me?", "The name field matters most for search. Put your profession there, for example \"Lena | Vegan Baker\"."],
      ["How often should I change my bio?", "Whenever your offer, link or topic changes. Otherwise leave it."]
    ],
    related: ["instagram-caption-generator", "username-generator", "instagram-hashtag-generator", "word-counter"]
  }),
  "username-generator": defineContent({
    title: "Username Generator Using Keywords - Social & Gaming",
    description: "Generate up to 30 usernames from your name or a keyword. Pick a clean, gaming, pro or creator style for Instagram, TikTok, X, YouTube or GitHub. Free.",
    h1: "Username Generator Using Your Name or Keywords",
    intro: "Enter a word you like, choose a style and platform, and get a list of username ideas within that platform's length limit. Then check in the app if your favourite is free.",
    keyword: "username generator",
    keywords: ["username generator using keywords", "username generator based on keywords", "social media username generator", "instagram username generator", "gaming username generator", "generate username"],
    howTo: "How to generate a username",
    steps: [
      ["Enter a keyword", "Your name, a hobby or a word you like. Leave it empty for general ideas."],
      ["Choose style and platform", "X allows only 15 characters, so ideas for it are shorter."],
      ["Check that it is free", "Try the name in the app, and on the other networks you use."]
    ],
    uses: [
      ["New accounts", "Find a name when yours is taken."],
      ["Gaming", "Get handles with a gaming word for Steam, Discord or consoles."],
      ["Creators and freelancers", "Choose one name that works on every platform."]
    ],
    limits: ["It does not check if a name is available.", "Names use lowercase letters, numbers, dots and underscores. Some platforms, such as GitHub, do not allow all of these.", "Ideas come from an AI service. When it is not available, your keyword is combined with word lists and numbers."],
    fixes: [
      ["Too many names contain numbers", "Try the pro or creator style, which adds words instead."],
      ["GitHub refuses the name", "GitHub allows only letters, numbers and single hyphens. Replace dots and underscores."],
      ["The name is cut off", "Your keyword is long for that platform. Use a shorter one."]
    ],
    faqs: [
      ["How do I generate a username using keywords?", "Enter one word that describes you, such as your name, hobby or job, and run the tool. Two short words also work and are joined into one. Try a second keyword if the first list does not suit you."],
      ["What makes a good username?", "Short, easy to say and easy to spell. If you have to explain it, choose another."],
      ["Is it safe to use my real name?", "For professional accounts, yes. For games and forums, a name without your birth year or city protects your privacy better."],
      ["What if my name is taken everywhere?", "Add a word that says what you do, such as studio, writes or codes, instead of random numbers."],
      ["What are the length limits?", "15 characters on X, 24 on TikTok, 30 on Instagram and YouTube, and 39 on GitHub."],
      ["Can I change my username later?", "On most platforms yes, but old links and mentions may stop working, and somebody else can take the old name."]
    ],
    related: ["business-name-generator", "instagram-bio-generator", "random-name-generator", "password-generator"]
  }),
  "business-name-generator": defineContent({
    title: "Business Name Generator - Short, Brandable Ideas",
    description: "Generate short invented business names from your industry, keywords and style. Includes a checklist for domains, trademarks and registration.",
    h1: "Business Name Generator",
    intro: "Describe your business, choose a style and get up to 12 short, made-up names. Use them as raw material, then check the domain and trademark before you decide.",
    keyword: "business name generator",
    keywords: ["company name generator", "brand name generator", "startup name ideas", "shop name generator"],
    howTo: "How to find a business name",
    steps: [
      ["Describe the business", "For example \"coffee shop\" or \"accounting software\"."],
      ["Add keywords and a style", "The first keyword influences some of the invented names."],
      ["Check your shortlist", "Say each name aloud, then look at domains, trademarks and company registers."]
    ],
    example: { input: "Business type: coffee shop", output: "Novaly\nElsely\nSarara\nNocofly", note: "The real list is longer and changes with every run." },
    uses: [
      ["New companies", "Collect many ideas quickly before you narrow them down."],
      ["Product names", "Find a name for an app, collection or service."],
      ["Client workshops", "Start a discussion about how a brand should sound."]
    ],
    limits: ["Domains, trademarks and company registers are not checked.", "Names are invented words, not descriptions such as \"City Plumbing\".", "Ideas come from an AI service. When it is not available, syllables are combined at random."],
    fixes: [
      ["The names have nothing to do with my business", "Invented names rarely do. Add a descriptive line below the name, such as \"Novaly Coffee Roasters\"."],
      ["The .com domain is taken", "Add a word such as get, shop or your city, or use your country's domain."],
      ["A name is hard to say", "Remove it. People should be able to spell it after hearing it once."]
    ],
    faqs: [
      ["How do I check if a business name is taken?", "Search your national company register, the trademark database (USPTO in the US, UK IPO in the UK, IP India in India, CIPO in Canada), the domain and social networks."],
      ["Do I need a trademark?", "Not to start, but registering a company or domain does not give you trademark rights. Ask a professional if the brand is important."],
      ["Should the name describe what I do?", "A descriptive name is understood at once, but is harder to protect. An invented name is easier to protect, but needs more marketing."],
      ["How long should a business name be?", "One or two words, and up to about 12 letters, are easiest to remember."],
      ["Can I use a generated name commercially?", "We claim no rights to the names. Another company may already use one, so always check before you print anything."]
    ],
    related: ["username-generator", "color-palette-generator", "qr-code-generator", "favicon-generator"]
  })
};
