# Project structure

## Layout

```
├── index.html              # Page shell: head/meta, header, app root, footer, floating buttons
├── css/
│   └── style.css           # All site styles (clean light theme)
├── js/
│   └── main.js             # Catalogue data (16 real products), pages, shop filter, router, chat assistant
├── assets/
│   └── client/             # Logo, product photo pairs (simple + box), catalogue cover
├── README.md
├── LICENSE
├── CONTRIBUTING.md
├── .gitignore
└── docs/
    ├── STRUCTURE.md        # This file
    └── DEPLOYMENT.md
```

One concern per folder: HTML in the root, styles in `css/`, scripts in
`js/`, client images in `assets/client/`, documentation in `docs/`.
Product images are base64-wrapped SVG files so they can be pushed as text.

## Page map

All pages are hash-routed from `js/main.js`.

| Route | Page |
| --- | --- |
| `#/` | Home: split hero, e-catalogue band, categories, advantages, colour guide, benefits, solutions, full product grid, detailed categories, quality stats, FAQ preview |
| `#/shop` | Shop: all 16 products with category filter |
| `#/shop/<category>` | Shop filtered to one category (led-bulbs, ice-panels, smd-lights, flood-lights, fan-rods) |
| `#/product/<id>` | Product detail: flip photo, spec table, WhatsApp quote button, related products |
| `#/about` | About MR Traders, advantages, quality stats |
| `#/catalogue` | E-Catalogue 2026 cover, WhatsApp request, category lineup |
| `#/faq` | Frequently asked questions |
| `#/contact` | Quote steps, WhatsApp contact form, contact details, map |

Older routes from the previous design (products, specifications, why-us,
catalogs, etc.) redirect to the matching new page.

## Key components

- **Hover-flip cards** — simple product photo normally, packaging photo on
  hover/focus; ice panels show the plain white panel first
- **WhatsApp quoting** — no prices on site; every product, the header quote
  button, the catalogue band and the contact form open WhatsApp to
  0328-2100028 with a prefilled message
- **Ask MR Traders assistant** — small chat panel above the WhatsApp button
  with quick answers on products, warranty, catalogue and bulk orders
- **Floating buttons** — WhatsApp bottom-right, back-to-top bottom-left
