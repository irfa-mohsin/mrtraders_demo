# MR Traders — LED Lights in Lahore, Pakistan

Clean light storefront for MR Traders: the real 16-product catalogue range
(LED bulbs, SMD Moon Light ice panels, Signature/Glow SMD downlights, COB
light, IP66 flood lights and fan rods), with quotes handled on WhatsApp.

**Live site:** https://irfa-mohsin.github.io/mrtraders_demo/
(or open `index.html` / serve the repo root with any static host.)

## Features

- **Home** — split hero, e-catalogue band, main categories, advantages,
  3000K/4000K/6500K colour guide, benefits, Residential / Commercial /
  Industrial solutions, full product grid, quality stats and FAQ preview
- **Hover-flip product cards** — simple product photo normally, packaging
  photo on hover (ice panels show the plain white panel first)
- **Shop** — all 16 products with category filter; product detail pages with
  full specs and a WhatsApp quote button (no prices published; pricing
  depends on quantity and project)
- **Catalogue page** — MR Traders E-Catalogue 2026 cover with a WhatsApp
  request button for the full file
- **About, FAQ, Contact** — contact form opens WhatsApp; map pins
  Canal Road, Naya Pull, Tajpura, Lahore
- **Floating buttons** — WhatsApp chat, Ask MR Traders assistant, back-to-top
- **Responsive** — desktop and mobile, no horizontal overflow

## Tech stack

- HTML5, CSS3, JavaScript (no build step, no backend, hash-routed SPA)
- Google Fonts: Archivo (headings), Manrope (body)
- Product images in `assets/client/` as base64-wrapped SVG files

## Project structure

```
├── index.html              # Page shell: head/meta, header, app root, footer, floating buttons
├── css/
│   └── style.css           # All site styles (light theme)
├── js/
│   └── main.js             # Catalogue data, pages, shop filter, router, chat assistant
├── assets/
│   └── client/             # Logo, product photo pairs, catalogue cover
├── README.md
├── LICENSE
├── CONTRIBUTING.md
├── .gitignore
└── docs/
    ├── STRUCTURE.md        # Repo layout and page map
    └── DEPLOYMENT.md       # How to run and deploy
```

See [docs/STRUCTURE.md](docs/STRUCTURE.md) for the page map.

## Quick start

```bash
python3 -m http.server 8000
# then open http://localhost:8000
```

## Deployment

- **GitHub Pages:** Settings → Pages → Deploy from branch → `main` / `/ (root)`
- **Any static host:** upload the repo root (Netlify, Vercel, Cloudflare Pages)

See [docs/DEPLOYMENT.md](docs/DEPLOYMENT.md).

## Contact shown on site

Malik M. Riaz: 0328-2100028 · info@mrtraderslights.com ·
Canal Road, Naya Pull, Tajpura, Opp PSO Pump, Lahore · 9:00 AM to 5:00 PM

## License

MIT — see [LICENSE](LICENSE).
