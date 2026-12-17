// The public film catalogue: home page slices and grid, full-screen player,
// "More films" on brand pages, and the contact form's film card all read from here.
// To add a film: put <name>-reel.mp4 and <name>-poster.jpg in public/videos, a short silent
// clip and its first frame in public/videos/previews/<id>.mp4 + .jpg, then add an entry below.
import { VIDEOS, CLEANCULT_CHAPTERS, CASTILE_CHAPTERS, PLUTO_CHAPTERS } from "./config";
import { PITCHES } from "./pitches";

export const CATEGORIES = [
  { id: "kitchen", label: "Kitchen and drinks" },
  { id: "sleep", label: "Sleep and air" },
  { id: "desk", label: "Desk and sound" },
  { id: "cleaning", label: "Cleaning" },
] as const;

export interface Film {
  id: string;
  brand: string;
  page: string; // the brand page's path, without the slash. Empty if the film has no page. Pitch emails link here: never change one.
  aliases: string[]; // other things people type for this brand
  category: (typeof CATEGORIES)[number]["id"];
  title: string;
  length: string;
  line: string;
  src: string;
  poster: string;
  preview: string;
  still: string;
  chapters: { t: number; label: string }[];
}

type Source = { src: string; poster: string; title: string; length: string };
const film = (
  id: string, brand: string, page: string, aliases: string[], category: Film["category"],
  { src, poster, title, length }: Source, chapters: { t: number; label: string }[], line: string,
): Film => ({
  id, brand, page, aliases, category, title, length, line, src, poster,
  preview: `/videos/previews/${id}.mp4`, still: `/videos/previews/${id}.jpg`,
  chapters: chapters.map(({ t, label }) => ({ t, label })),
});

const { cookware360, carepod, slumbercloud, upliftdesk } = PITCHES;

/** Films without a brand page: src, poster and clips all follow from the id. */
const concept = (id: string, brand: string, category: Film["category"], title: string, length: string, line: string, chapters: [number, string][]) =>
  film(id, brand, "", [], category, { src: `/videos/${id}-reel.mp4`, poster: `/videos/${id}-poster.jpg`, title, length }, chapters.map(([t, label]) => ({ t, label })), line);

const ALL: Film[] = [
  concept("zalto", "Zalto", "kitchen", "The ring above the glass", "0:53",
    "Wine gives off a vapor you can't see. The film makes it visible, and shows what the right glass does to it.",
    [[0, "Same wine, two glasses"], [6, "A camera that sees vapor"], [12, "A ring at the rim"], [22, "Other glasses, no ring"], [30, "Inside a Zalto Denk'Art"], [40, "The aroma gathers"], [44, "What's in your hand tonight?"]]),
  concept("smith", "Smith Teamaker", "kitchen", "Three hours in the mug", "0:54",
    "Two forgotten mugs of tea. One tastes like tree bark. The other is still smooth, and there's a reason.",
    [[0, "Two forgotten mugs"], [8, "Still smooth"], [12, "It isn't really tea"], [24, "Now the wild part"], [26, "It starts out green"], [34, "Then it turns red"], [40, "Smith Red Nectar"]]),
  concept("audeze", "Audeze", "desk", "Thinner than a hair", "0:56",
    "Two headphones, opened up. One pushes sound from a single spot. The other moves it all at once.",
    [[0, "Thinner than a human hair"], [4, "How most headphones work"], [11, "Where the detail goes"], [15, "Inside an Audeze"], [22, "The whole surface moves"], [24, "3.2 times the area"], [31, "You hear the edges"], [36, "Maxwell 2 and LCD-X"]]),
  concept("humanscale", "Humanscale", "desk", "Armrests that follow you", "0:45",
    "Lean back in most office chairs and your elbows are left hanging. This one leans with you.",
    [[0, "Lean back in your chair"], [8, "Fixed to the seat"], [14, "Elbows left hanging"], [20, "18 pounds of arms"], [28, "The Freedom chair"], [32, "Armrests that lean too"]]),
  concept("stanley", "Stanley", "kitchen", "A bottle of nothing", "0:41",
    "Why ice lasts two days in a steel cup. The answer is a thin gap with nothing in it.",
    [[0, "Why is it $45?"], [6, "Sliced open"], [10, "Two walls, nothing between"], [16, "How heat travels"], [24, "Nothing to jump to"], [30, "11 hours cold, 2 days iced"], [38, "A bottle of nothing"]]),
  concept("bigberkey", "Big Berkey", "kitchen", "A football field in two teaspoons", "0:55",
    "How much surface hides inside a water filter, and what happens to water on its way through.",
    [[0, "A football field in your filter"], [8, "Activated carbon"], [14, "Almost four tennis courts"], [18, "Not like a pasta strainer"], [26, "Into the maze"], [38, "Why slow is better"], [42, "No plug, just gravity"]]),
  concept("artoftea", "Art of Tea", "kitchen", "Why black tea is black", "0:52",
    "The thing that turns a sliced apple brown also turns green tea into black.",
    [[0, "Ask an apple"], [8, "One plant, every tea"], [12, "The browning enzyme"], [20, "Green, then white"], [30, "Oolong, then black"], [38, "Chamomile isn't tea"], [42, "Three teas and an imposter"]]),
  film("pluto", "Pluto Pillow", "pluto", ["plutopillow"], "sleep", VIDEOS.pluto, PLUTO_CHAPTERS,
    "Your brain rinses itself overnight. The film shows how, then why the way you sleep matters."),
  film("cleancult", "Clean Cult", "cleancult", ["cleancut"], "cleaning", VIDEOS.cleancult, CLEANCULT_CHAPTERS,
    "Ten laundry jugs, one recycling bowling ball, and a carton that uses 90% less plastic."),
  film("360cookware", "360 Cookware", "360cookware", ["cookware"], "kitchen", cookware360.video, cookware360.moments,
    "A pan cut open, so you can watch the heat travel from the burner to the edge."),
  film("carepod", "Carepod", "carepod", ["carepodusa", "care pod"], "sleep", VIDEOS.carepod, carepod.moments,
    "A heated bedroom turns into a desert, so dry winter air is something you can see."),
  film("slumbercloud", "Slumber Cloud", "slumbercloud", [], "sleep", VIDEOS.slumbercloud, slumbercloud.moments,
    "NASA-funded glove research, told as the reason a mattress pad keeps you cool."),
  film("castile", "Clean Cult", "cleancult-castile", ["cleancut", "castile"], "cleaning", VIDEOS.castile, CASTILE_CHAPTERS,
    "A slippery bottle, two feet of foam, and the milk-carton line rebuilt to hold soap."),
  film("upliftdesk", "UPLIFT Desk", "upliftdesk", ["uplift"], "desk", upliftdesk.video, upliftdesk.moments,
    "One $250 desk bought three times, next to one desk that lasts fifteen years."),
];

// Home page and player order. The first seven are the ones everybody sees.
const ORDER = ["zalto", "smith", "carepod", "audeze", "humanscale", "stanley", "bigberkey", "pluto", "slumbercloud", "360cookware", "artoftea", "upliftdesk", "cleancult", "castile"];
export const FILMS = ORDER.map((id) => ALL.find((f) => f.id === id)!);

/** Other brands' films, same category first. */
export const moreFilms = (brand: string, category?: string, n = 3) =>
  FILMS.filter((f) => f.page && f.brand !== brand)
    .sort((a, b) => Number(b.category === category) - Number(a.category === category))
    .slice(0, n);
