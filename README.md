# Portfolio

심호성's portfolio, live at https://devho.net. Next.js (static export), Tailwind CSS, shadcn/ui and motion.

- The layout comes from the Magic UI portfolio template (MIT, `licenses/magicui-portfolio.txt`).
- All content (greeting, awards, skills, education, contact, labels) is in `src/data/resume.tsx`.
- Skill logos are the one-color SVGs in `public/icon/tech/`.
- The devho logo is a black block with a prompt icon over "devho". The full logo appears only in the share image (`tools/brand/og.html`); the page shows the icon alone on the devho studio row (`src/components/logo.tsx`, black in light mode, white in dark). `public/icon.svg` is the favicon. `public/og/cover.png` and `public/apple-icon.png` are screenshots of the pages in `tools/brand/` at 1200x630 and 180x180; serve `tools/brand/` over http (for example `python3 -m http.server`), open each page at that size and capture it again after changing the logo or the intro line.
- `npm run build` writes the static site to `dist/`.
- Pushing to `main` deploys to production. Work happens on `develop` first.

```sh
npm ci
npm run dev      # http://localhost:3000
npm run build
```
