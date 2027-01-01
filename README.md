# Ekaterina Cheliadinova Photographie

Source code of [www.ekaterinacheliadinova.com](https://www.ekaterinacheliadinova.com), a static Next.js site in French and English.

## How publishing works

**Work on `main`. Never edit `gh-pages` by hand.**

Each push to `main` updates the live site:

1. **GitHub Actions** (`.github/workflows/deploy.yml`) builds `main` and replaces the contents of `gh-pages` with the result.
2. **GitHub Pages** serves `gh-pages` at www.ekaterinacheliadinova.com.

`public/CNAME` tells GitHub Pages which domain to use. Do not delete it. The domain's DNS records are managed at Namecheap.

## Run it on your computer

```bash
npm ci
npm run dev
```

Then open http://localhost:3000. Run `npm run build` before pushing to check that the site builds.

## Where things are

| Path | What it is |
| --- | --- |
| `app/page.jsx` | Home page |
| `app/page*/` | The other pages (the folder name is the web address) |
| `app/texte.js` | French and English texts, gallery links |
| `app/data.js` | Which photos each gallery shows |
| `public/images/` | Original photos |
| `public/optimized-images/` | Lighter copies, the ones the site displays |
| `scripts/optimize_images.py` | Makes the lighter copies |
| `docs/seo-ideas.md` | Ideas for improving search visibility |

## Add a photo

1. Put the original in `public/images/<gallery>/`.
2. Create the lighter copies (needs Python and Pillow): `python scripts/optimize_images.py --format webp`
3. Add the file name to the right list in `app/data.js`.
