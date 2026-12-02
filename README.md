# Praveen Ramesh — Portfolio

My personal portfolio site: a static single-page app with three switchable themes and small arcade games you can play in the page, with no framework and no build step.

![Portfolio banner](docs/banner.png)

**Try it:** [praveenramesh.work](https://praveenramesh.work)

## Features
- Three themes: **pro** (default, styled after GitHub's dark theme), **neo-dark** and **neo**. Pick one with `?theme=neo-dark` or `?theme=neo`.
- Pinned-repo cards with each project's banner, language and topics, and a downloadable résumé.
- Three canvas arcade games in the Playground section: a maze chaser, Snake and a space shooter.
- All content lives in one data file, so the text changes without touching the layout.
- Respects `prefers-reduced-motion`.

## Built with
HTML · CSS · vanilla JavaScript (native ES modules) · Canvas 2D · GitHub Pages

## Run it
Needs: Python 3 (or any static file server).

```bash
git clone https://github.com/PraveenRamesh04/PraveenRamesh04.github.io.git
cd PraveenRamesh04.github.io
python3 -m http.server 5173
```

Then open <http://localhost:5173>.

## How it works
- `index.html` loads `src/main.js` as a module; there is no bundler.
- `src/core/themeManager.js` loads a theme's `styles.css` and `components.js` on demand.
- `src/core/renderer.js` builds the page from `src/data/portfolioData.js` with the active theme's components.
- Each game in `src/games/` is imported only when opened; its start function returns a stop function that cleans up.

[ARCHITECTURE.md](ARCHITECTURE.md) walks through every module.

## Highlights
Themes swap at runtime without a build: each theme is a CSS file plus a components module that renders the same data, so a new look is one folder under `src/themes/`.

## License
© 2026 Praveen Ramesh. All rights reserved.
