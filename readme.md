# Marrow Seeds — Next.js static site

Static export of the Marrow Seeds website, built for GoDaddy shared hosting (no Node server needed).

## Build & deploy

```bash
npm install
npm run build        # writes the finished site to ./out
```

Upload **everything inside `out/`** (including the hidden `.htaccess`) to GoDaddy's `public_html`.

`npm run build` also runs `scripts/make-relative.mjs`, which rewrites every asset/link URL in `out/` to a relative path. So you can double-click `out/index.html` to preview it from disk (file://), and the site also works from a sub-folder. Internal links point at `…/index.html` files for that reason. Do not run plain `next build` for deployment — it leaves root-absolute URLs.

## Where to edit things

| What | File |
| --- | --- |
| Address, phone, email, nav menu, footer links, form endpoint | `src/data/site.ts` |
| About / Research / Ours / NFF text | `src/data/pages.ts` |
| Castor varieties (add a crop by adding an entry) | `src/data/products.ts` |
| Home page cards and carousel slides | `src/app/page.tsx` |
| Styling | `src/app/globals.css` (Bootstrap 5 + animate.css live in `src/styles/vendor`) |
| Images | `public/img` |

`public/.htaccess` adds a 404 page and 301-redirects the old `/webpages/*.html` URLs to the new ones.
