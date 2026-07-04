/**
 * ============================================================
 *  UNO CREATIVE AGENCY — SITE CONTENT
 * ============================================================
 *  This is the ONLY file you need to edit to update the site:
 *  headlines, stats, services, languages, process steps, and
 *  every video in the portfolio.
 *
 *  You do NOT need to know how to code. Just:
 *   1. Find the section you want to change (search this file
 *      for the label, e.g. "HOME PAGE" or "VIDEOS").
 *   2. Edit the text between the quotes " ".
 *   3. Save the file, commit, and push to GitHub.
 *   4. Vercel redeploys automatically in ~60 seconds.
 *
 *  To add a new video, copy one of the objects inside the
 *  `videos` array below, paste it, and change its values.
 * ============================================================
 */

// ---------- TYPES (do not edit) ----------
export type Platform = "tiktok" | "instagram";

export interface Video {
  id: string;               // unique id, no spaces, e.g. "v001"
  title: string;            // short title shown under the video
  brand: string;            // client / brand name
  category: string;         // must match one of `categories` below
  platform: Platform;       // "tiktok" or "instagram"
  url: string;              // full link to the TikTok or Instagram post
  views: number;            // performance metric (editable)
  likes: number;            // performance metric (editable)
  language: string;         // one of the languages below
}

// ============================================================
//  BRAND
// ============================================================
export const brand = {
  name: "Uno",
  fullName: "Uno Creative Agency",
  tagline: "We reverse the algorithm's default.",
  description:
    "A social media content studio that creates scroll-stopping TikTok and Instagram work in eight languages — built on trend fluency, cultural precision, and a strategy behind every post.",
};

// ============================================================
//  HOME PAGE
// ============================================================
export const home = {
  heroEyebrow: "SOCIAL MEDIA CREATIVE AGENCY",
  heroHeadline: "Everyone else plays the algorithm straight. We play the reverse card.",
  heroSub:
    "Uno makes TikTok and Instagram content that turns attention around — for brands who want more than views. Local nuance, global fluency, eight languages, one studio.",
  primaryCta: "See the work",
  secondaryCta: "How we work",

  stats: [
    { label: "Videos produced", value: "180+" },
    { label: "Languages", value: "8" },
    { label: "Brands served", value: "50+" },
    { label: "Avg. watch-through lift", value: "2.4x" },
  ],

  whyHeadline: "Why brands play this card",
  whyItems: [
    {
      title: "Trend fluency, not trend-chasing",
      body: "We catch a trend early enough to shape it around your brand, not bolt your brand onto something already dying.",
    },
    {
      title: "Built for the swipe",
      body: "Every cut, caption, and first-second hook is designed against how people actually scroll — not how a brief reads.",
    },
    {
      title: "Real language, not translation",
      body: "Amharic humor, Arabic formality, Korean pacing — content is rebuilt for each market, never just subtitled.",
    },
    {
      title: "Numbers you can defend",
      body: "Every piece we ship is tracked. You'll always know what worked, in which language, and why.",
    },
  ],

  closingHeadline: "Ready to flip the script on your feed?",
  closingSub: "Tell us about your brand — we'll tell you what we'd make first.",
  closingCta: "Start a conversation",
};

// ============================================================
//  VIDEO CATEGORIES  (each becomes one swipeable column)
//  Order here = order shown on the Our Work page.
// ============================================================
export const categories: { key: string; label: string; description: string }[] = [
  {
    key: "trending",
    label: "Trending Moments",
    description: "Fast-turnaround content built around live trends and sounds.",
  },
  {
    key: "storytelling",
    label: "Brand Storytelling",
    description: "Narrative-led content — origin stories, behind-the-scenes, brand world-building.",
  },
  {
    key: "educational",
    label: "Educational & Value",
    description: "Tips, how-tos, and useful information formatted for the feed.",
  },
  {
    key: "entertainment",
    label: "Entertainment",
    description: "Comedy, skits, and relatable content built to be shared.",
  },
  {
    key: "community",
    label: "Community & UGC",
    description: "Duets, reactions, and user-generated content features.",
  },
  {
    key: "product",
    label: "Product Showcases",
    description: "Launches, unboxings, and product-led content that still entertains.",
  },
];

// ============================================================
//  LANGUAGES
// ============================================================
export const languages = [
  { code: "am", flag: "🇪🇹", name: "Amharic", market: "Ethiopian urban youth", note: "Slang, humor, local reference points" },
  { code: "om", flag: "🇪🇹", name: "Oromo", market: "Oromo communities", note: "Cultural authenticity and respect" },
  { code: "ti", flag: "🇪🇹", name: "Tigrinya", market: "Tigrayan & diaspora audiences", note: "Heritage-forward storytelling" },
  { code: "en", flag: "🌍", name: "English", market: "Pan-African & global", note: "Professional, current, platform-native" },
  { code: "ar", flag: "🇸🇦", name: "Arabic", market: "Gulf & wider Arab markets", note: "Register-aware, calendar-conscious" },
  { code: "fr", flag: "🇫🇷", name: "French", market: "Francophone Africa", note: "Sophisticated tone, local idiom" },
  { code: "ko", flag: "🇰🇷", name: "Korean", market: "Hallyu-engaged audiences", note: "High-polish, trend-paced" },
  { code: "zh", flag: "🇨🇳", name: "Chinese", market: "E-commerce & tech-forward buyers", note: "Direct, conversion-focused" },
];

// ============================================================
//  HOW WE WORK PAGE
// ============================================================
export const howWeWork = {
  heroHeadline: "How We Work",
  heroSub:
    "A repeatable process for building content that performs — in any language, for any platform.",

  philosophyHeadline: "Our philosophy",
  philosophyBody:
    "We don't translate content — we rebuild it. Every post is re-authored for the language it's in, not repackaged from a single master version. That's the difference between a post that gets watched and one that gets scrolled past.",

  process: [
    { title: "Research & Strategy", body: "We study the brand, the audience, and the platform behavior specific to each target market before writing a single script." },
    { title: "Creative Development", body: "Concepts are stress-tested across languages early, so nothing gets lost — or added awkwardly — in adaptation later." },
    { title: "Production & Optimization", body: "Each video is shot and cut to platform spec, with hooks, pacing, and captions tuned per language." },
    { title: "Community Management", body: "We monitor and respond in real time, in-language, so engagement doesn't stall after publish." },
    { title: "Analytics & Iteration", body: "Every post feeds the next brief — we track what worked, by market, and adjust the following week's content." },
  ],

  services: [
    { icon: "content", title: "Content Creation", body: "Short-form video for TikTok, Instagram, and YouTube Shorts." },
    { icon: "globe", title: "Multilingual Strategy", body: "Campaigns planned and produced across eight languages." },
    { icon: "community", title: "Community Management", body: "Real-time engagement and response, in-language." },
    { icon: "trend", title: "Trend Analysis", body: "Early trend identification, filtered for brand fit." },
    { icon: "culture", title: "Cultural Consulting", body: "Accuracy and sensitivity checks for every market we enter." },
    { icon: "chart", title: "Performance Optimization", body: "Ongoing analysis to improve watch-through and conversion." },
  ],

  postingStrategy: {
    frequency: "3–5 posts per week, per platform",
    peakTimes: ["6–9 PM local time (evening scroll)", "11 AM–1 PM local time (midday break)", "Adjusted per market and language"],
    contentMix: [
      { label: "Trend-based & entertaining", value: 60 },
      { label: "Educational / value-add", value: 20 },
      { label: "Brand & product-specific", value: 20 },
    ],
  },

  audience: [
    "Ages 16–35 primary, 35–50 secondary",
    "Digital-native, trend-aware, culturally engaged",
    "Local, diaspora, and international segments",
    "Native speakers and cultural enthusiasts alike",
  ],
};

// ============================================================
//  VIDEOS
//  Add a new video by copying one block and editing the values.
//  `category` must exactly match a `key` from `categories` above.
// ============================================================
export const videos: Video[] = [
  {
    id: "v001",
    title: "Coffee ritual, reimagined",
    brand: "Tomoca Coffee",
    category: "trending",
    platform: "tiktok",
    url: "https://www.tiktok.com/@uno.agency/video/0000000000001",
    views: 182000,
    likes: 24300,
    language: "Amharic",
  },
  {
    id: "v002",
    title: "Behind the roast",
    brand: "Tomoca Coffee",
    category: "storytelling",
    platform: "instagram",
    url: "https://www.instagram.com/reel/EXAMPLE0000002/",
    views: 96000,
    likes: 11200,
    language: "English",
  },
  {
    id: "v003",
    title: "3 things your skin routine is missing",
    brand: "Nuria Beauty",
    category: "educational",
    platform: "tiktok",
    url: "https://www.tiktok.com/@uno.agency/video/0000000000003",
    views: 245000,
    likes: 38900,
    language: "Arabic",
  },
  {
    id: "v004",
    title: "When the delivery guy becomes a regular",
    brand: "Kaldi's Express",
    category: "entertainment",
    platform: "tiktok",
    url: "https://www.tiktok.com/@uno.agency/video/0000000000004",
    views: 512000,
    likes: 71000,
    language: "Amharic",
  },
  {
    id: "v005",
    title: "Duet this if your mom does this too",
    brand: "Habesha Threads",
    category: "community",
    platform: "instagram",
    url: "https://www.instagram.com/reel/EXAMPLE0000005/",
    views: 88000,
    likes: 15400,
    language: "Tigrinya",
  },
  {
    id: "v006",
    title: "First look: the new drop",
    brand: "Habesha Threads",
    category: "product",
    platform: "tiktok",
    url: "https://www.tiktok.com/@uno.agency/video/0000000000006",
    views: 134000,
    likes: 19800,
    language: "Oromo",
  },
  {
    id: "v007",
    title: "이 트렌드 아직도 안 해봤어?",
    brand: "Seoulmate Cosmetics",
    category: "trending",
    platform: "tiktok",
    url: "https://www.tiktok.com/@uno.agency/video/0000000000007",
    views: 301000,
    likes: 42200,
    language: "Korean",
  },
  {
    id: "v008",
    title: "L'histoire derrière la marque",
    brand: "Maison Belle",
    category: "storytelling",
    platform: "instagram",
    url: "https://www.instagram.com/reel/EXAMPLE0000008/",
    views: 61000,
    likes: 7300,
    language: "French",
  },
  {
    id: "v009",
    title: "为什么这个产品卖爆了",
    brand: "TechNova",
    category: "product",
    platform: "tiktok",
    url: "https://www.tiktok.com/@uno.agency/video/0000000000009",
    views: 219000,
    likes: 28700,
    language: "Chinese",
  },
];
