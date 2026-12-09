# Deploying to Vercel (ap28folio.vercel.app)

## 1. Check it builds locally
```bash
npm install
npm run build
```
Fix any error here first; Vercel runs the same command.

## 2. Push to GitHub
```bash
git add -A
git commit -m "Personalise portfolio"
git push
```
`portrait/photo.webp` and `.env*` files are git-ignored, so they are never pushed.

## 3. Import the repo on Vercel
1. vercel.com > Add New > Project > pick the GitHub repo.
2. Framework preset: Next.js (auto-detected). Leave build and output settings as they are.
3. Open **Environment Variables** and add the ones in step 4 *before* the first deploy.
4. Click Deploy.

## 4. Environment variables
All are optional. The site builds without them, but the contact form will not send.

| Name | Value | Needed for |
|---|---|---|
| `RESEND_API_KEY` | key from resend.com > API Keys | Contact form (option 1) |
| `GMAIL_APP_PASSWORD` | 16-character Google App Password | Contact form (option 2, fallback) |
| `CONTACT_EMAIL` | `architpasayat28@gmail.com` | Where messages arrive (also the Gmail sender) |
| `NEXT_PUBLIC_GA_ID` | `G-XXXXXXXXXX` | Google Analytics (skipped if empty) |
| `PORTRAIT_BLOB_PATH` | `photo.webp` | Only if your Blob file has another name |

Notes:
- Contact form: set `RESEND_API_KEY` or `GMAIL_APP_PASSWORD`. Resend's free test sender only delivers to the email you signed up to Resend with, so sign up with architpasayat28@gmail.com. Gmail needs 2-step verification turned on, then Google Account > Security > App passwords.
- Tick Production, Preview and Development for each variable (Production at minimum).
- `NEXT_PUBLIC_` variables are baked in at build time, so redeploy after changing one.
- After adding or changing any variable: Deployments > latest > ... > Redeploy.

## 5. Portrait photo (optional)
The pixel-art portrait reads a private photo on the server.
1. Project > Storage > Create > Blob > make the store **Private** and connect it to the project. Vercel adds `BLOB_READ_WRITE_TOKEN` automatically.
2. Upload your cut-out photo (transparent background, about 4:5) named `photo.webp`.
3. Redeploy. Without a photo the section shows the animated flow field instead.

## 6. Domain
`ap28folio.vercel.app` is a Vercel project domain. Project > Settings > Domains: make sure it is listed and set as primary. If Vercel gave you a different suffix (for example `ap28folio-xyz.vercel.app`), update `url` in `src/lib/site.ts` to match, then push.

## 7. After the first deploy
- Visit `/sitemap.xml`, `/robots.txt` and `/manifest.webmanifest` to confirm they load.
- Paste the URL into the LinkedIn Post Inspector or opengraph.xyz to check the social card. Platforms cache the old image, so re-scrape it there.
- Submit the sitemap in Google Search Console.
- Send a test message through the contact form.
- The IMPACT Lab page is marked noindex and left out of the sitemap while it is a placeholder. When you write it up, delete `placeholder: true` in `src/lib/projects.ts`.
