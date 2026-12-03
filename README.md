# Louisville North Campground — website

React rebuild of [louisvillenorthcampground.com](https://louisvillenorthcampground.com/), a WordPress site moving to
GitHub. Every original page, URL, heading (H1–H6 at its original level), paragraph and image is kept. All media is
hosted in this repository. See [AUDIT.md](AUDIT.md) for the audit of the live site and the open items.

## Stack

- **React 19** + **Vite 8**, routed by **React Router 8**. Every page is **prerendered** to static HTML, so the site
  works on any static host: GitHub Pages, Netlify, Cloudflare Pages or S3.
- **Motion 14** handles the scroll animations: split-text headlines, clip-path image reveals, parallax, a pinned
  horizontal section, scroll-lit text, count-ups and page-transition curtains. **Lenis** adds smooth scrolling.
  Both respect `prefers-reduced-motion`.
- Fonts are DM Serif Display and Figtree, self-hosted through Fontsource. Icons come from lucide-react.

## Commands

```bash
npm install
npm run dev              # http://localhost:5180
npm run build            # dist/ (static, prerendered) + sitemap.xml, robots.txt, 404.html
npm run preview          # http://localhost:4180
npm run verify:content   # checks every original heading/paragraph/image is on the built pages
```

### Migration scripts (already run; re-runnable)

```bash
npm run migrate:crawl     # crawl the live site + download every media file -> _migration/originals
npm run migrate:dump      # page outlines -> _migration/content (local only)
npm run migrate:optimize  # WebP copies -> public/media, src/data/media.json
```

## Where things live

| Path | What |
|---|---|
| `src/data/content.js` | All page copy, word for word, with image references (original `wp-content` paths) |
| `src/data/site.js` | Phone, e-mail, address, booking link, navigation |
| `src/pages/` | One component per original page |
| `_migration/originals/` | Archive of every original media file, unchanged |
| `_migration/expected-content.json` | Snapshot of the original pages used by `verify:content` (also runs in CI) |

## Deploy

Pushing to `main` builds the site, verifies the content and publishes it to GitHub Pages
(`.github/workflows/deploy.yml`). Set repository **variables** as needed:

- `VITE_CONTACT_FORM_ENDPOINT`: where the contact form posts (Formspree, Web3Forms, …). With no endpoint set, the
  form opens the visitor's email app instead.
- `VITE_NEWSLETTER_ENDPOINT`: optional. The footer newsletter form posts here; it defaults to the contact endpoint.
- `VITE_GTAG_ID`: the Google tag (`GT-5NGCHJX`). Set it for production only.

When a custom domain is set in the GitHub Pages settings, the site builds for `/` automatically.
