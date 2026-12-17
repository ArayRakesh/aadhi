# Dazmo: content strategy and 3D film site (dazmo.space)

Astro + Tailwind + GSAP. Builds to static files in `dist`, served by a Cloudflare Worker that also
handles the contact form (`worker/`).

## Change things in 10 seconds
- Prices, email and chapter times: `src/config.ts` (`SITE.pilotPrice`, `PLANS` for the monthly plans)
- Christmas offer: `OFFER` in `src/config.ts`. It ends by itself; move `ends` to change the deadline
- Films on the home page and in the player: `src/films.ts`
- The story, prices layout and questions on the home page: the lists at the top of `src/pages/index.astro`

## Add a film
1. Put the vertical 9:16 `.mp4` in `public/videos/`.
2. Put a short silent clip and a still in `public/videos/previews/`, as `<id>.mp4` and `<id>.jpg`.
3. Add the film to `src/films.ts`. The grid, filters, player and contact form pick it up.

The first seven films show on the home page; the rest sit behind "Show all films".
The opening row is the `slices` list in `src/pages/index.astro`.

Every film has a shareable link that opens it in the player: `/#watch-<id>`.

## Links that fill in the contact form
- `/contact?topic=pilot` (or `monthly`, `notes`, `question`, `other`)
- `/contact?about=carepod&topic=notes` also shows which film it is about
- `&brand=Name` fills in the brand

## Pages
- `/`: home
- `/carepod`, `/slumbercloud`, `/360cookware`, `/upliftdesk`, `/pluto`, `/cleancult`, `/cleancult-castile`:
  brand pages. Pitch emails point here, so never change these addresses.
- `/ryan`: private page, left out of the film list on purpose
- Redirects for typos: `public/_redirects`

## Run locally (needs Node 22+)
    npm install
    npm run dev        # http://localhost:4321

The contact form's spam check refuses localhost, so test sending on the real domain.

## Publish
Changes on `main` are what the live site is built from. Work on a branch and merge when it is approved.
