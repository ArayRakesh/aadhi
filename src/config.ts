// ─────────────────────────────────────────────────────────────
//  EDIT THIS FILE TO UPDATE THE SITE. Everything else reads from here.
// ─────────────────────────────────────────────────────────────

export const SITE = {
  name: "Dazmo",                       // the studio: wordmark, page titles, home page
  url: "https://dazmo.space",
  turnstileSiteKey: "0x4AAAAAAGxFRfeaa4AC-PY-", // public; the secret lives in Cloudflare
  role: "Content Strategy & 3D Films",
  tagline: "We get products watched, shared and bought.",
  director: "Aray Rakesh",             // the person: signs the pitch pages
  directorRole: "Content Strategist & 3D Director, Dazmo",
  availability: "Q1 2027 PILOT SLOTS OPEN",
  turnaround: "72-HOUR TURNAROUND",
  pilotPrice: "$1,000",                // one film, as promised on the brand pages
};

// The Christmas offer. At `ends` Starter goes back to its normal price by itself.
export const OFFER = {
  ends: "2026-12-26T05:00:00Z",        // midnight at the end of December 25, US Eastern time
  endsLabel: "December 25",
  price: 1000,                         // Starter until then; its normal price is in PLANS
};

// Plans, in the order they show. Each one is planned for a different kind of brand.
export const PLANS = [
  { name: "Starter", price: 2000, films: 2, monthly: false, line: "For a brand that wants to see what this kind of film can do.",
    groups: [
      { title: "Content strategy", items: ["The angle most worth filming, found for you", "Who each film is for, and why they'd share it", "A plan for what to film next, and why"] },
      { title: "Hooks for reach", items: ["An opening written to stop the scroll", "An original story and script for each film", "Three 5-second openings per film, to test as ads"] },
      { title: "Posting guidance", items: ["When and where to post each film", "Caption, hashtags and cover, ready to use"] },
    ] },
  { name: "Growth", price: 2500, films: 6, monthly: true, line: "For a brand ready to post regularly and learn what its audience responds to.",
    groups: [
      { title: "Content strategy", items: ["A fresh plan every month: angles, audience and topics", "Films planned across your product range", "A monthly review of your Instagram views, saves and shares"] },
      { title: "Hooks for reach", items: ["An opening written to stop the scroll", "An original story and script for each film", "Three 5-second openings per film, to test as ads"] },
      { title: "Posting guidance", items: ["When and where to post each film", "Caption, hashtags and cover, ready to use"] },
    ] },
  { name: "Scale", price: 5000, films: 10, monthly: true, line: "For a busy team that wants its film content run from start to finish.",
    groups: [
      { title: "Content strategy", items: ["A fresh plan every month: angles, audience and topics", "Films planned across your product range", "A monthly review of your Instagram views, saves and shares"] },
      { title: "Hooks for reach", items: ["An opening written to stop the scroll", "An original story and script for each film", "Three 5-second openings per film, to test as ads"] },
      { title: "Posting, done for you", items: ["We post the films on your accounts", "We write the captions and make the covers", "We plan and manage the posting schedule"] },
    ] },
];
// The same in every plan
export const EVERY_FILM = { title: "Every film", items: ["Your product built in 3D, from photos or CAD files", "30–60 seconds, with voiceover and captions", "9:16 and 4:5, for Reels, TikTok, Shorts and ads", "Stills to approve first, then a round of notes"] };
export const usd = (n: number) => `$${Math.round(n).toLocaleString("en-US")}`;

// Video files live in /public/videos. Drop an .mp4 in with the exact name below.
// Missing files show a dark studio placeholder instead of a broken player.
export const VIDEOS = {
  cleancult: {
    src: "/videos/cleancult-reel.mp4",
    poster: "/videos/cleancult-poster.jpg",
    title: "Bowling-Pin Proof",
    client: "Clean Cult",
    tag: "Unofficial spec spot",
    length: "0:34",
  },
  castile: {
    src: "/videos/cleancult-castile-reel.mp4",
    poster: "/videos/cleancult-castile-poster.jpg",
    title: "Castile in a Carton",
    client: "Clean Cult",
    tag: "Unofficial spec spot",
    length: "1:24",
  },
  pluto: {
    src: "/videos/pluto-pillow-reel.mp4",
    poster: "/videos/pluto-pillow-poster.jpg",
    title: "How the Pluto Pillow works",
    client: "Pluto Pillow",
    tag: "Unofficial spec spot",
    length: "0:47",
  },
  slumbercloud: {
    src: "/videos/slumbercloud-reel.mp4",
    poster: "/videos/slumbercloud-poster.jpg",
    title: "From Spacesuit to Bed",
    client: "Slumber Cloud",
    tag: "Unofficial spec spot",
    length: "1:00",
  },
  carepod: {
    src: "/videos/carepod-reel.mp4",
    poster: "/videos/carepod-poster.jpg",
    title: "Drier than the Sahara",
    client: "Carepod",
    tag: "Unofficial spec spot",
    length: "1:03",
  },
};

// Chapter buttons on /cleancult. `t` is seconds into the video.
export const CLEANCULT_CHAPTERS = [
  { t: 0, label: "How many get recycled?", note: "Ten pink laundry jugs set up like pins, and a blue recycling bowling ball rolling in. A visual question that earns the scroll-stop." },
  { t: 4, label: "Only 2. The other 8? Gone.", note: "The strike sends eight jugs to landfill (EPA data on screen). The fix isn't a better blue bin; it's not buying the jug." },
  { t: 16, label: "Yeah. Like milk.", note: "Clean Cult's carton takes the stage, then a seesaw weighs it against an 80 oz jug: 64 loads, 90% less plastic." },
  { t: 25, label: "Done! Leave the jug. Join the Cult.", note: "Into the wash, the full scent lineup, and a sign-off in Clean Cult's own playfully provocative voice." },
];

// Chapter buttons on /cleancult-castile. `t` is seconds into the video.
export const CASTILE_CHAPTERS = [
  { t: 0, label: "Slippery plastic bottle.", note: "The everyday problem: a bottle that slides out of your hand, and zero clue how much goes in the mop bucket." },
  { t: 10, label: "Pure castile soap. In a carton.", note: "The carton takes the rainbow stage. Yeah. Like milk." },
  { t: 17, label: "Most hand soaps: 8–14% soap.", note: "The formula proof: concentrated soap made from coconut and olive oil, plus aloe and vitamin E." },
  { t: 28, label: "1 carton = 32 spray bottles.", note: "One carton, many jobs: about 50¢ a bottle, 21 loads of laundry, one very muddy dog. And don't mix it with vinegar." },
  { t: 43, label: "Built for milk.", note: "The factory story: a rebuilt milk line, gravity fill, nozzles that don't clog, seals made for high pH, 16 patents later." },
  { t: 62, label: "26× more per truck.", note: "90% less plastic, more soap per shipment, then on shelf at Sprouts and Amazon for $14.99." },
  { t: 72, label: "Some cults are toxic. Not us.", note: "The punchline and sign-off: send this to the 12-bottle friend, and start with fresh peppermint." },
];

// Chapter buttons on /pluto, on the reel's scene cuts.
export const PLUTO_CHAPTERS = [
  { t: 0, label: "Your brain drains at night" },
  { t: 5, label: "The glymphatic system" },
  { t: 18, label: "The wash runs best on your side" },
  { t: 25, label: "Too flat or too tall" },
  { t: 32, label: "Pluto Pillow fixes that" },
  { t: 38, label: "35+ custom variations" },
  { t: 43, label: "Built for how you sleep" },
];
