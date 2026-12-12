// ─────────────────────────────────────────────────────────────
//  EDIT THIS FILE TO UPDATE THE SITE. Everything else reads from here.
// ─────────────────────────────────────────────────────────────

export const SITE = {
  name: "Aray Rakesh",
  role: "Independent 3D Commercial Director",
  email: "arayrakesh01@gmail.com",
  availability: "Q1 2027 PILOT SLOTS OPEN",
  turnaround: "72-HOUR TURNAROUND",
};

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
  encha: {
    src: "/videos/encha-reel.mp4",
    poster: "",
    title: "Whisk Physics",
    client: "Encha",
    tag: "Spec concept · Educational storytelling",
    length: "0:18",
  },
  hardware: {
    src: "/videos/hardware-study.mp4",
    poster: "",
    title: "Machined Detail",
    client: "Hardware Study",
    tag: "Self-initiated · Product proof",
    length: "0:15",
  },
};

// Chapter buttons on /cleancult. `t` is seconds into the video.
export const CLEANCULT_CHAPTERS = [
  { t: 0, label: "How many get recycled?", note: "Ten pink laundry jugs set up like pins, and a blue recycling bowling ball rolling in. A visual question that earns the scroll-stop." },
  { t: 4, label: "Only 2. The other 8? Gone.", note: "The strike sends eight jugs to landfill (EPA data on screen). The fix isn't a better blue bin; it's not buying the jug." },
  { t: 16, label: "Yeah. Like milk.", note: "Clean Cult's carton takes the stage, then a seesaw weighs it against an 80 oz jug: 64 loads, 90% less plastic." },
  { t: 25, label: "Done! Leave the jug. Join the Cult.", note: "Into the wash, the full scent lineup, and a sign-off in Clean Cult's own playfully provocative voice." },
];
