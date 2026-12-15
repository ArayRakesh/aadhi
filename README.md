# Dazmo: studio site (dazmo.space)

Astro + Tailwind + GSAP. Builds to plain static files for Cloudflare Pages.

## Change things in 10 seconds
Open `src/config.ts`:
- `email`: your real address (used by every button)
- `VIDEOS`: titles, labels, lengths and file paths
- `CLEANCULT_CHAPTERS`: the timestamp buttons on /cleancult (seconds)

## Add videos
Put these files in `public/videos/` (vertical 9:16 .mp4, under about 8 MB each):
`cleancult-reel.mp4`, `encha-reel.mp4`, `hardware-study.mp4`.
If one is missing, a dark "Reel pending" placeholder shows instead of a broken player.

## Run locally (needs Node 20+)
    npm install
    npm run dev        # http://localhost:4321

## Deploy to Cloudflare Pages
1. Push this folder to a GitHub repo.
2. Cloudflare dashboard > Workers & Pages > Create > Pages > Connect to Git.
3. Framework preset: **Astro**. Build command: `npm run build`. Output directory: `dist`.
4. Add your custom domain under the project's Custom domains tab.

No Git? Run `npm run build` and drag the `dist` folder into Pages > Upload assets.

## What's included
- `/`: main portfolio
- `/cleancult`: private pitch page (noindex meta + X-Robots-Tag header, not linked anywhere)
- `/cleancut` redirects to `/cleancult` (typo guard, in `public/_redirects`)
