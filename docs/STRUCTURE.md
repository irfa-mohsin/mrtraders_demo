# Project structure

## Layout

```
mrtraders_demo/
├── index.html              # Page shell only: head, fonts, nav, app root, footer
├── css/
│   └── style.css           # All site styles (43 KB)
├── js/
│   ├── main.js             # App logic: catalog data, pages, filters, quote builder, calculator, 3D stage
│   └── vendor/
│       └── three.min.js    # Three.js library for the 3D product stage
├── assets/
│   └── images/             # Product and hero images (no data URIs in code)
│       ├── bulb.webp, panel.webp, down.jpeg, tube.webp, flood.jpeg, street.webp, hero.webp
│       ├── mr-01.webp … mr-20.jpeg   # Site images, incl. 13 real MR product photos
│       └── WhatsApp Image … .jpeg    # Original user-supplied photos (17 unique, 6 duplicates)
├── README.md
├── LICENSE
├── CONTRIBUTING.md
├── .gitignore
└── docs/
    ├── STRUCTURE.md        # This file
    └── DEPLOYMENT.md
```

One concern per folder, like a professional project: HTML in the root, styles in
`css/`, scripts in `js/` (third-party code in `js/vendor/`), images in
`assets/images/`, and documentation in `docs/`. Nothing is inlined into
`index.html` any more — it only links `css/style.css`, `js/vendor/three.min.js`
and `js/main.js`.

## Page map

All pages are hash-routed from `js/main.js`, in the MR Traders dark / amber theme.

| Page | Purpose |
| --- | --- |
| Home | Hero with 3D stage, stats, sectors, catalog tabs, origin, results, featured categories, sustainability, FAQ |
| Products | Shop with filters, search and sort (31 sample products) |
| Product detail | Specs, guide price, 3D viewer, Add to Quote |
| Applications | 16 application pages (home, office, factory, warehouse, street, etc.) |
| Warranty | 3 warranty-tier pages |
| About | Brand story and origin |
| Our Clients | Client showcase |
| OEM Partnership | OEM / private-label programme |
| Certifications | Standards and certifications |
| Careers | Open roles |
| Go Green Go Smart | Sustainability + savings calculator |
| Projects | Projects + case pages |
| Catalogs | Downloadable catalogs |
| Blog | Articles |
| Press | Press releases |
| Contact | Quote builder + enquiry form |

## Key components

- **3D stage** — hero product viewer, drag to rotate, tab switching syncs specs / price
- **Catalog** — segmented filters, live result count, labeled spec grid (Power / Brightness / Warranty), In-quote badge
- **Quote builder** — sticky quote bar, quantity controls, copy / download quote
- **Calculator** — savings estimate from old lighting vs LED
- **Comparison slider** — before / after lighting
