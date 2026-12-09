# MR Traders — Premium LED Lighting in Pakistan

> Showcase + Quote demo website for MR Traders, a Pakistan LED lighting brand.
> Better than the reference sites in design, clarity and speed — with an interactive 3D product stage.

**Live demo:** open `index.html` in a browser, or serve the repo root with any static host / GitHub Pages.

## Features

- **Interactive 3D product stage** — drag to rotate High-Bay, Flood, Bulb and Panel; specs, price and Add to Quote sync from the stage
- **Product shop** — 31 sample products with filters, search and sort by category, application, wattage, price and warranty
- **Product detail pages** — specs, guide price, 3D viewer and Add to Quote
- **Quote builder** — add items, set quantities, copy or download the quote, then send it from the Contact page
- **Savings calculator** — old lighting vs LED, yearly saving estimate
- **Before / after light comparison slider**
- **Full site structure** — Home, Products, Applications, Warranty, About, Clients, OEM Partnership, Certifications, Careers, Go Green Go Smart, Projects, Catalogs, Blog, Press and Contact
- **Responsive** — desktop and mobile, no horizontal overflow
- **Fonts** — Sora (headings), Manrope (body), IBM Plex Mono (specs / labels)

## Tech stack

- HTML5, CSS3, JavaScript (no build step, no backend)
- 3D product stage (WebGL / canvas)
- Google Fonts: Sora, Manrope, IBM Plex Mono

## Project structure

```
mrtraders_demo/
├── index.html              # Page shell only
├── css/
│   └── style.css           # All site styles
├── js/
│   ├── main.js             # App logic, catalog, pages, quote builder, 3D stage
│   └── vendor/
│       └── three.min.js    # Three.js for the 3D product stage
├── assets/
│   └── images/             # hero, bulb, panel, down, tube, flood, street
├── README.md               # This file
├── LICENSE                 # MIT License
├── CONTRIBUTING.md         # How to contribute
├── .gitignore
└── docs/
    ├── STRUCTURE.md        # Repo layout and page map
    └── DEPLOYMENT.md       # How to run and deploy
```

See [docs/STRUCTURE.md](docs/STRUCTURE.md) for the full page map.

## Quick start

```bash
# Option 1: open directly
open index.html

# Option 2: serve locally (recommended, for fonts and 3D)
python3 -m http.server 8000
# then open http://localhost:8000
```

## Deployment

- **GitHub Pages:** Settings → Pages → Deploy from branch → `main` / `/ (root)`
- **Any static host:** upload `index.html` to the web root (Netlify, Vercel, Cloudflare Pages, shared hosting)

See [docs/DEPLOYMENT.md](docs/DEPLOYMENT.md).

## Status

Sample demo. Products, guide prices, phone and address are placeholders.
Replace them with real MR Traders products, prices and contact details before launch.

## License

MIT — see [LICENSE](LICENSE).
