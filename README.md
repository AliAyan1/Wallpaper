# Qaiser Paper Mart — Wallpaper Catalog

A clean, minimal, and elegant single-page website that showcases wallpapers and lets customers order instantly via WhatsApp.

## Features

- Premium, minimal design with a light background and serif accents
- Responsive grid (4 → 3 → 2 → 1 columns) for any device
- Sticky header with smooth in-page scrolling
- Hero section with a poetic tagline
- Lightbox preview with keyboard navigation (← → Esc) and per-design WhatsApp order link
- Floating WhatsApp button (with pulse animation) on every screen
- Lazy-loaded images for fast performance
- Pure HTML, CSS, and vanilla JavaScript — no build step, no dependencies

## File structure

```
wallpaper/
├── index.html       # Markup & sections
├── styles.css       # Design system & layout
├── script.js        # Gallery rendering, lightbox, WhatsApp links
├── images/          # 73 wallpaper photos (wp-01.png … wp-73.png)
└── README.md
```

## Getting started

Just open `index.html` in any modern browser. No server required.

If you'd like to test it on a local web server (recommended for caching headers and lazy-loading):

```bash
# Python 3
python -m http.server 8080

# Or Node (npx)
npx serve .
```

Then visit http://localhost:8080.

## WhatsApp configuration

The phone number and pre-filled message are defined at the top of `script.js`:

```js
const PHONE = "923364226474";
const MESSAGE = "Hello, I want to order a wallpaper from Qaiser Paper Mart.";
```

To update the contact number or default message, change those two constants. The header CTA, hero CTA, footer link, floating button, and per-design lightbox button will all use the new values.

## Adding or replacing wallpapers

1. Drop new images into the `images/` folder.
2. Name them sequentially: `wp-01.png`, `wp-02.png`, …
3. Update the `TOTAL` constant in `script.js` to match the number of images.

Product names cycle through a curated list (`Floral Heritage`, `Modern Texture`, `Pastel Stripes`, etc.) defined in `COLLECTIONS` inside `script.js` — feel free to edit the list to match your inventory.

## Deployment

The site is fully static, so it can be deployed to any static host:

- GitHub Pages
- Netlify (drag-and-drop the folder)
- Vercel
- Cloudflare Pages
- Any classic web host (just upload the folder via FTP)

## Brand details

- **Name**: Qaiser Paper Mart
- **Tagline**: We sell all kinds of wallpapers
- **WhatsApp**: +92 336 4226474
