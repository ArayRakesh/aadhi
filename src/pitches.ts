// Private spec-pitch pages that share the /pluto layout (src/components/BrandPitch.astro).
// Copy speaks to the brand team, so one URL works for everyone at the company.
// Moment times (`t`, seconds) sit on each reel's scene cuts. Themes: src/styles/pitch.css.

export interface Pitch {
  slug: string;
  brand: string;
  fonts: string;
  video: { src: string; poster: string; title: string; length: string };
  facts: string[];
  headline: [string, string];
  opener: string;
  moments: { t: number; label: string }[];
  uses: { title: string; body: string }[];
  next: string[];
}

const video = (slug: string, title: string, length: string) => ({
  src: `/videos/${slug}-reel.mp4`, poster: `/videos/${slug}-poster.jpg`, title, length,
});

export const PITCHES: Record<string, Pitch> = {
  cookware360: {
    slug: "360cookware",
    brand: "360 Cookware",
    fonts: "Figtree:wght@400;500;600&family=Gilda+Display",
    video: video("360cookware", "Inside a 360 Cookware pan", "0:49"),
    facts: ["Handcrafted in West Bend, WI", "No PFAS coatings", "7,000+ 5-star reviews"],
    headline: ["Stainless steel is terrible at spreading heat.", "See how 360 fixed it."],
    opener: "Your site says it's not just what the cookware is made from, it's how it cooks. Most shoppers never get to see that part, so I made a 49-second 3D video that cuts a 360 pan open and shows the heat moving through it: surgical-grade steel where food touches, an aluminum core, and magnetic steel underneath for induction.",
    moments: [
      { t: 0, label: "Plot twist: steel is bad at heat" },
      { t: 5, label: "Steel vs aluminum, side by side" },
      { t: 17, label: "Why not just use aluminum?" },
      { t: 25, label: "Bonding the two together" },
      { t: 29, label: "Inside the pan" },
      { t: 37, label: "Heat, edge to edge" },
      { t: 41, label: "Handcrafted in West Bend" },
    ],
    uses: [
      { title: "Organic Instagram", body: "A kitchen-science story with a plot twist up front, made to be watched through and sent to the friend who keeps burning eggs." },
      { title: "Your holiday sale", body: "Ready to run next to Spend More, Save More, so shoppers see why the pan is worth it before they see the price." },
      { title: "January ads", body: "New year, healthier cooking: the same cut runs as paid social in January, no new production needed." },
    ],
    next: ["Any copy or product changes, folded in.", "Final files for Instagram, the holiday sale and January ads.", "Next up: a video on how Vapor® Cooking works."],
  },

  carepod: {
    slug: "carepod",
    brand: "Carepod",
    fonts: "Google+Sans+Flex:wght@400;500;600",
    video: video("carepod", "Drier than the Sahara", "1:03"),
    facts: ["Doctor-invented", "Filter-free", "In 364K+ homes"],
    headline: ["Your heated bedroom can get drier than the Sahara.", "Carepod puts the water back."],
    opener: "It's peak dry-air season, and most people blame the cold for their itchy skin and scratchy throat. The real cause is what heating does to winter air, so I made a 63-second 3D video that shows it happening, then brings in the Cube Plus: stainless steel tank, self-sanitizing, no filters to buy.",
    moments: [
      { t: 0, label: "A desert in your bedroom" },
      { t: 4, label: "Think of air like a sponge" },
      { t: 15, label: "What your heater really does" },
      { t: 24, label: "Humidity crashes to 10%" },
      { t: 37, label: "Cube Plus clears the sand" },
      { t: 41, label: "700 sq ft, up to 32 hours" },
      { t: 52, label: "Stainless steel, no filters" },
    ],
    uses: [
      { title: "Organic Instagram", body: "A winter-science story that explains the static shock and the 3am sore throat, then gets sent to whoever controls the thermostat." },
      { title: "Your Holiday Sale", body: "Ready right away to run next to the Ultimate Wellness Gift message while people are shopping for someone else's bedroom." },
      { title: "January ads", body: "The heat stays on for months after the holidays. The same cut runs as paid social all winter, no new production needed." },
    ],
    next: ["Any copy or product changes, folded in.", "Final files for Instagram, the Holiday Sale and January ads.", "Next up: an anti-mold video, inside the stainless steel tank."],
  },

  slumbercloud: {
    slug: "slumbercloud",
    brand: "Slumber Cloud",
    fonts: "Inria+Serif:ital,wght@0,400;1,400&family=Inter:wght@400;500;600",
    video: video("slumbercloud", "From spacesuit gloves to your bed", "1:00"),
    facts: ["Born for space", "Certified Outlast®", "Designed in Denver, CO"],
    headline: ["Every brand says “cooling.”", "Yours started with NASA."],
    opener: "“Born for space. Built for great sleep.” is a better story than anything else in the bedding aisle, and most hot sleepers have never heard it. So I made a 60-second 3D video that tells it: NASA-funded research for spacesuit gloves, the ice-in-a-glass trick behind it, and how Outlast® does the same job in your bedding.",
    moments: [
      { t: 0, label: "It started with a spacesuit glove" },
      { t: 9, label: "The ice-in-a-glass trick" },
      { t: 19, label: "Packed into tiny capsules" },
      { t: 25, label: "−250° to +250° in orbit" },
      { t: 33, label: "Built into Slumber Cloud" },
      { t: 45, label: "Hot sleeper or blanket thief?" },
      { t: 51, label: "Start with the mattress pad" },
    ],
    uses: [
      { title: "Organic Instagram", body: "A space story that ends in a question couples will argue about in the comments: hot sleeper or blanket thief?" },
      { title: "Your 25% off sale", body: "Ready right away to run next to the sitewide offer, so shoppers know why this isn't just another cooling sheet." },
      { title: "January ads", body: "New year, better sleep: the same cut runs as paid social in January, no new production needed." },
    ],
    next: ["Any copy or product changes, folded in.", "Final files for Instagram, the sitewide sale and January ads.", "Next up: videos for the UltraCool Pillow and TENCEL™ sheets."],
  },

  upliftdesk: {
    slug: "upliftdesk",
    brand: "UPLIFT Desk",
    fonts: "Newsreader:ital,opsz,wght@0,6..72,400;0,6..72,500;1,6..72,400&family=Open+Sans:wght@400;500;600",
    video: video("upliftdesk", "One desk. Fifteen years.", "0:41"),
    facts: ["Since 2002", "15-year warranty", "4.8★ from 17,000+ reviews"],
    headline: ["A cheap standing desk costs more.", "Just do the 15‑year math."],
    opener: "A spec sheet can't show a shopper what a wobbling frame or a burnt-out motor feels like in year five. So I made a 41-second video that does: a $250 desk you end up buying three times, then one UPLIFT V3 with the BIFMA-compliant height range, the cable management and the 15-year warranty behind it.",
    moments: [
      { t: 0, label: "The most expensive desk you'll buy" },
      { t: 6, label: "You buy it three times" },
      { t: 10, label: "Motor, wobble, cables" },
      { t: 19, label: "Enter the UPLIFT V3" },
      { t: 24, label: "Fits 95% of people" },
      { t: 28, label: "15-year warranty" },
      { t: 32, label: "$750 vs $599" },
    ],
    uses: [
      { title: "Organic Instagram and LinkedIn", body: "A simple bit of math people send straight to whoever orders the furniture at their office." },
      { title: "Your Winter Sale", body: "Ready right away to run next to the WINTER code before it ends on December 28." },
      { title: "January office budgets", body: "New budgets open in January. The same cut runs as paid social for Business Solutions, no new production needed." },
    ],
    next: ["Any copy or product changes, folded in.", "Final files for Instagram, LinkedIn and paid social.", "Next up: videos for the 4‑Leg and L‑Shaped desks."],
  },
};
