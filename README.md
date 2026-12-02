# TOOLVERSE

**Tagline:** Tools That Make Life Easier.

A responsive, static-first online tools website using your supplied TOOLVERSE wordmark and TV emblem.

## Included
- Responsive black-and-red interface
- Search and category filters
- 30 working browser-based utilities
- Light/dark theme toggle
- Browser favicon and mobile touch icon
- No paid APIs, API keys, account system, or backend required for the included tools
- Local browser storage for theme preference

## Run locally
1. Extract the ZIP.
2. Open `index.html` in a modern browser.

For best results, run a local static server:
- Python: `python -m http.server 8000`
- Then visit `http://localhost:8000`

## Deploy
Upload the complete `TOOLVERSE` folder to any static web host (for example GitHub Pages, Cloudflare Pages, Netlify, or your own hosting). No build step is required.

## Important notes
- QR code generation is listed in the interface but the QR rendering module is not bundled in this offline starter. Add a locally hosted QR library to enable QR image rendering without relying on a paid API.
- PDF editing/conversion, background removal, cloud sync, user accounts, and admin content management are not included in this static release. These need additional libraries, backend services, or carefully selected integrations.
- The logo artwork is used as supplied. The square TV emblem is used for the favicon/app icon and the wide artwork is used in the header.
- Google Fonts is loaded from a public CDN; the site falls back to system fonts if unavailable.

## Project structure
```
TOOLVERSE/
  index.html
  styles.css
  app.js
  README.md
  assets/
    toolverse-logo.png
    toolverse-tv-icon.png
    favicon.png
```
