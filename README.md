# Portfolio Template

A personal portfolio built with Next.js 15, React 19, Tailwind CSS v4, GSAP and Lenis. All personal content is placeholder text: replace it with your own.

## Features

- Cinematic intro loader (plays once per 12 hours, skipped for reduced-motion users)
- Smooth scrolling with GSAP ScrollTrigger reveals and pinned sections
- Project list with a case-study page per project at `/projects/[slug]`
- Contact form (Resend, Gmail SMTP fallback, validation, rate limiting)
- Optional pixel-art portrait generated on the server from your photo
- SEO: metadata, Open Graph image, sitemap, robots, manifest, icons
- Self-hosted fonts and `prefers-reduced-motion` support

## Quick start

**Requirements:** Node.js 18.17+ (20 LTS recommended) and npm.

```bash
npm install
cp .env.example .env.local     # optional, see "Environment variables"
npm run dev
```

Open http://localhost:3000.

Other commands: `npm run build`, `npm run start`, `npm run lint`, `npm run format`.

## Make it yours

Search the project for these placeholders: `Your Name`, `you@example.com`, `your-domain.example.com`, `your-username`, `Project 1 Title`, `20XX`.

| What | Where |
|---|---|
| Name, Footer names in other languages (`localizedNames`), email, location, time zone, tagline, rotating roles, social links, site URL | `src/lib/site.ts` (edit this first) |
| Page title, description, keywords, social cards | `src/lib/metadata.ts` |
| JSON-LD skills (`knowsAbout`) | `src/app/layout.tsx` |
| About text, experience/education timeline | `src/components/sections/AboutMe.tsx` |
| "How I work" services | `src/components/sections/Services.tsx` |
| Tech stack (the big scrolling list; one name per tool, grouped by category) | `src/components/sections/TechStack.tsx`, icons in `public/Services/` |
| Scrolling keywords strip | `src/components/sections/MarqueeStrip.tsx` |
| Projects (text, links, stats, images) | `src/lib/projects.ts` |
| Resume download | replace `public/resume.pdf` |
| Social/OG image | replace `public/og-image.png` (1200x630) |
| Favicon and app icons | `src/app/icon.png`, `src/app/apple-icon.png`, `src/app/favicon.ico`, `public/icon-*.png`, `public/apple-touch-icon.png` |
| Colors and fonts | `src/app/globals.css` |

### Adding or removing projects

1. Put screenshots in `public/Projects/<folder>/` (WebP, about 1600x770).
2. Add or delete an entry in the `projects` array in `src/lib/projects.ts`. Each needs a unique `slug`; its images and `hoverImage` must point to the files you added.

### Portrait (optional)

The About section draws a pixel-art portrait from a photo. The browser never receives the photo, only a small grid of dots.

- Locally: put a cut-out photo (PNG or WebP, transparent background, about 4:5) at `portrait/photo.webp` in the project root. The folder is git-ignored.
- On Vercel: upload `photo.webp` to a private Blob store and connect it to the project. Set `PORTRAIT_BLOB_PATH` if the file has another name.
- With no photo, the section falls back to an animated flow field.

## Environment variables

All optional (copy `.env.example` to `.env.local`).

| Variable | Purpose |
|---|---|
| `RESEND_API_KEY` | Sends contact emails via Resend. Its free test sender only delivers to the email you signed up with. |
| `GMAIL_APP_PASSWORD` | Gmail SMTP fallback. Needs 2-step verification on the Google account. |
| `CONTACT_EMAIL` | Where messages arrive. Defaults to `site.email`. |
| `NEXT_PUBLIC_GA_ID` | Google Analytics ID. Skipped when empty. |
| `PORTRAIT_BLOB_PATH` | Portrait file name in your Blob store (default `photo.webp`). |

In development with no keys, submitted messages are saved to `messages.txt` and the form still shows success. After changing variables on Vercel, redeploy.

## Deploy

**Vercel (easiest):** push to GitHub, import the repo at vercel.com, add your env vars, deploy. Update `site.url` in `src/lib/site.ts` to your real domain.

**Self-host:** `npm run build && npm run start`.

## Project structure

```
src/
  app/            routes, layout, contact API, portrait route, icons
  components/     canvas, home, project, providers, sections, shared, ui
  lib/            site.ts, projects.ts, metadata.ts, GSAP setup
  utils/          helpers
public/           Projects/ (screenshots), Services/ (tech icons), og-image.png, resume.pdf
```

## License

MIT. See `LICENSE`.
