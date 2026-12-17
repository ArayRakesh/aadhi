// The public film catalogue: home page slices and grid, full-screen player, "Find your film",
// "More films" on brand pages, and the contact form's film card all read from here.
// To add a film: put <name>-reel.mp4 and <name>-poster.jpg in public/videos, a short silent
// clip and its first frame in public/videos/previews/<id>.mp4 + .jpg, then add an entry below.
import { VIDEOS, CLEANCULT_CHAPTERS, CASTILE_CHAPTERS, PLUTO_CHAPTERS } from "./config";
import { PITCHES } from "./pitches";

export const CATEGORIES = [
  { id: "sleep", label: "Sleep and air" },
  { id: "cleaning", label: "Cleaning" },
  { id: "making", label: "Kitchen and office" },
] as const;

export interface Film {
  id: string;
  brand: string;
  page: string; // the brand page's path, without the slash. Pitch emails link here: never change one.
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

export const FILMS: Film[] = [
  film("pluto", "Pluto Pillow", "pluto", ["plutopillow"], "sleep", VIDEOS.pluto, PLUTO_CHAPTERS,
    "Your brain rinses itself overnight. The film shows how, then why the way you sleep matters."),
  film("cleancult", "Clean Cult", "cleancult", ["cleancut"], "cleaning", VIDEOS.cleancult, CLEANCULT_CHAPTERS,
    "Ten laundry jugs, one recycling bowling ball, and a carton that uses 90% less plastic."),
  film("360cookware", "360 Cookware", "360cookware", ["cookware"], "making", cookware360.video, cookware360.moments,
    "A pan cut open, so you can watch the heat travel from the burner to the edge."),
  film("carepod", "Carepod", "carepod", ["carepodusa", "care pod"], "sleep", VIDEOS.carepod, carepod.moments,
    "A heated bedroom turns into a desert, so dry winter air is something you can see."),
  film("slumbercloud", "Slumber Cloud", "slumbercloud", [], "sleep", VIDEOS.slumbercloud, slumbercloud.moments,
    "NASA-funded glove research, told as the reason a mattress pad keeps you cool."),
  film("castile", "Clean Cult", "cleancult-castile", ["cleancut", "castile"], "cleaning", VIDEOS.castile, CASTILE_CHAPTERS,
    "A slippery bottle, two feet of foam, and the milk-carton line rebuilt to hold soap."),
  film("upliftdesk", "UPLIFT Desk", "upliftdesk", ["uplift"], "making", upliftdesk.video, upliftdesk.moments,
    "One $250 desk bought three times, next to one desk that lasts fifteen years."),
];

/** Other brands' films, same category first. */
export const moreFilms = (brand: string, category?: string, n = 3) =>
  FILMS.filter((f) => f.brand !== brand)
    .sort((a, b) => Number(b.category === category) - Number(a.category === category))
    .slice(0, n);
