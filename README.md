# Cassidy L. Barrientos — professional website

A fresh, standalone static website. No Jekyll, theme fork, package installation, or local Git checkout is needed to edit the wording.

Start with [EDITING.md](EDITING.md). Change [website-copy.md](website-copy.md) on github.com; GitHub Actions builds and publishes the pages after each commit to main.

## Files

- `website-copy.md`: editable wording.
- `templates/`: HTML layout templates.
- `scripts/build.py`: standard-library Python renderer.
- `index.html`, `cv.html`: generated pages; edit the copy or templates instead.
- `styles.css`, `script.js`, `cv.js`: layout and interactions.
- `assets/`: optimized photographs and locally served fonts, including font licenses.
- `credits.html`: image attribution and conceptual-illustration disclosure.

## Domain

Selected domain: **cassidybarrientos.com**. Registration and ownership have not been verified. No DNS settings or CNAME have been added. Register the domain before connecting it to Pages.

## Preview without publishing

Run `python3 scripts/build.py` then `python3 -m http.server 4173` and open http://localhost:4173. Use a directory outside iCloud Drive for any local Git checkout.

## Editorial notes

The public selected CV excludes the supplied private address and phone number. Modeling graphics are conceptual illustrations, not research results. Exact prescribed-burn photographer/location credits still need confirmation. The Oakland redlining map has not been inserted; contextual writing can be developed for it later.
