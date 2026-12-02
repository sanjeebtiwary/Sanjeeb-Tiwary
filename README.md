# Sanjeeb Tiwary — portfolio

A static website in plain HTML, SCSS (compiled to CSS) and vanilla JavaScript. No framework, no build step needed to view it.

## Run it
- Quick look: open `index.html` in a browser.
- Local server: `npm install` then `npm start` (http://localhost:8080).
- Tests: `npm test` (loads every page in jsdom: filters, menu, theme, detail pages, math, links, contact form).

## Structure
```
index.html                  home page (project root)
pages/                      every other page
  about, experience, projects, project (detail), research, research-item (detail),
  writing, contact, cv, 404
assets/
  images/                   portrait + art/ (page and card artwork)
  icons/                    favicon
  fonts/katex/              math fonts (self-hosted)
  videos/                   (empty, reserved)
  docs/                     PDFs you add: résumé + source reports (see README.txt)
src/
  scss/                     source styles (7-1 layout)
    abstracts/              _variables, _functions, _mixins, _placeholders
    base/                   _reset, _global, _typography, _animations
    layout/                 _grid, _header, _footer, _sidebar, _page-header
    components/             _buttons, _navbar, _modal, _cards, _forms, _tags, _filters, _marquee, _loader, _states
    pages/                  _home, _about, _experience, _research, _reading, _cv, _contact
    themes/                 _light, _dark
    vendors/                _normalize
    main.scss               imports everything
  css/main.css              compiled output (+ vendor/katex.min.css)
  js/
    data/                   profile.js, reading.js, transcripts.js  ← all site content
    utils/                  constants.js, helpers.js, markdown.js, icons.js
    modules/                theme, navigation, modal, loader, form-validation, ui, reading
    pages/                  one script per page
    vendor/                 marked, KaTeX
    main.js                 builds the page shell and boots each page
tests/run.mjs
```

## Editing
- **Content** (projects, publications, experience, links): edit `src/js/data/profile.js` / `reading.js`.
- **Styles**: edit `src/scss/**`, then `npm run build:css` (or `npm run watch:css`).
- **Colours / dark mode**: `src/scss/themes/_light.scss` and `_dark.scss`.

## Credits
The "On this page" navigation on the project and research pages is a vanilla JS/CSS recreation of the behaviour of [Hook Sidebar by Rare UI](https://www.rareui.com/components/hooksidebar). Rare UI's licence (MIT + Commons Clause, with attribution) asks for a visible link back, which is in the site footer. Keep it, and read their licence before reusing or redistributing the component.

## Notes
- Scripts are classic (non-module) so the site also works when opened straight from disk.
- `index.html` sets `<html data-root="">`, pages set `data-root="../"`; `Site.link()` and `Site.asset()` use it to build correct paths.
- The contact form opens the visitor's email app with the message pre-filled (no server involved).
