# KUCHIMOTO

The site of Kuchimoto LLC at [kuchimoto.com](https://www.kuchimoto.com):
independent scientific research, advanced engineering and technological
invention, and its four ventures. English and Japanese (/ja).

Next.js 16 (App Router), TypeScript, Tailwind CSS 4, three.js through
@react-three/fiber, Lenis, Zod. No Framer Motion and no GSAP: motion is CSS
and small hooks. Deployed on Vercel.

## Run it

```
npm install
npm run dev      # http://localhost:3000
npm run build
npm run lint     # ESLint, then a check that no em dash is used anywhere
npm run check:directive   # the public-content rules (see CLAUDE.md)
```

## Where things are

| What | Where |
|---|---|
| Company facts, prices, engagement tracks, process | `src/data/site.ts` |
| The seven projects and their case studies | `src/data/projects.ts` |
| Pages | `src/app/` (`/`, `/work`, `/work/[slug]`, `/studio`, `/lab`, `/contact`, `/legal`) |
| Home sections | `src/components/home/` |
| 3D Kigumi sculpture (hero and Lab, hold to open the joinery), the coastal mist shader | `src/components/webgl/` |
| Sound (Web Audio, no audio files) | `src/components/audio/` |
| Header, menu, footer, preloader, sumi route curtain, smooth scroll | `src/components/layout/` |
| Scope inquiry form and its API | `src/components/contact/InquiryForm.tsx`, `src/app/api/inquire/route.ts` |
| Stripe webhook (kept for the account's checkout events) | `src/app/api/stripe/webhook/route.ts` |
| Old French/English/Japanese addresses | redirects in `next.config.ts` |

## Assets

Drop a new file at the same path to replace an asset:

- Project images: `public/images/projects/<slug>.jpg` (about 1600 px wide).
- Studio images: `public/images/studio/`. `kigumi-poster.jpg` (wide) and
  `kigumi-poster-tall.jpg` (phones) are stills of the live hero scene:
  the live scene fades in over it (desktops at once, phones at the first
  touch or scroll).
- Videos: `public/videos/<name>.mp4` and `.webm`, each with `<name>-poster.jpg`.
  `kuchimoto-reel-loop` is the muted 14-second cover (the studio reel montage,
  then the coast monolith);
  `kuchimoto-reel.mp4` plays with sound when PLAY REEL is clicked: the
  whole studio reel, then the coast monolith film, one 70 s film.
- The manifesto card: `public/videos/ink-to-code.mp4` and `.webm` (an ink drop on
  paper spreading into circuit lines, 10 s loop), with `ink-to-code-poster.jpg`.
  Replace the three files to change the film.
- Link previews (Facebook, LinkedIn, X): `public/og/kuchimoto-crafted.jpg`
  and `public/og/<slug>.jpg`, 1200 × 630. Rename the file when the image
  changes: Facebook caches previews by image address.

## Leads

The form saves every inquiry in the `leads` table of the Neon database
(`DATABASE_URL`) before any email, then emails it to `CONTACT_TO_EMAIL`
through Resend and sends the visitor a reply from samuel@kuchimoto.com.

Share links with a `ref` to know who brought a lead, for example
`https://www.kuchimoto.com/?ref=anna`. The ref, UTM tags and referrer are
stored with the lead (columns `ref`, `utm_*`, `referrer`, `landing_page`)
and shown in the notification email.

## Performance rules

- The hero paints a still first. three.js is imported on a desktop at the
  first move, scroll or key (or after 2.5 s), and on a phone at the first
  touch or scroll, as a lighter scene. Phones never download Lenis.
- Both fonts are preloaded: a font found late in the stylesheet holds the
  first paint on a phone.
- The dark band's mist is one fragment shader in plain WebGL (no three.js).
- Every WebGL canvas stops rendering when off screen.
- Videos load only near the screen and play only while visible.
- Reduced motion: no preloader, no smooth scroll, stills instead of 3D.
