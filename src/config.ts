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
    poster: "", // optional, e.g. "/videos/cleancult-poster.jpg"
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
  { t: 0, label: "Visual Metaphor Hook", note: "A blue recycling bowling ball smashes 8 pink plastic jugs—earning the scroll-stop in 3 seconds." },
  { t: 4, label: "Hero Carton + Contrast", note: "Introduces Clean Cult's iconic blue-and-white paper carton cleanly against single-use plastic clutter." },
  { t: 16, label: "Educational Seesaw Proof", note: "A seesaw weighs the carton against plastic jugs, turning the 90%-less-plastic math into something you can see." },
  { t: 25, label: "Brand-Native Punchline", note: "A playfully provocative closing line and logo lock-up, in Clean Cult's own voice." },
];
