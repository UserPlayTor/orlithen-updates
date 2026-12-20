# Orlithen website

A static, dependency-free site for GitHub Pages. Everything lives in `docs/`.

## Edit links, contacts and partners
Only edit `docs/assets/js/config.js`. Empty values ("") hide what uses them.

## Preview locally
    cd docs
    python -m http.server 8000
Then open http://localhost:8000/

## Files
- `index.html`: the whole site (single page, sections: hero, features, privacy,
  performance, platforms/download, partners, about, contact, footer).
- `404.html`: not-found page.
- `assets/css/site.css`: design system (colours, type, spacing) and layout.
- `assets/js/config.js`: central configuration.
- `assets/js/site.js`: applies the config, mobile menu, gentle reveal.
- `assets/img/`: logo (from assets/branding), real Orlithen page captures, social preview.
- `.nojekyll`: serve files as they are.

## Screenshots
`orlithen-start.webp` and `orlithen-downloads.webp` are Orlithen's real start
and downloads pages, rendered by the browser's own page code with neutral example
sites, inside the real Orlithen toolbar (personal tabs removed). To replace them,
keep the same file names (1920 px wide, plus a 960 px `-960` version).
