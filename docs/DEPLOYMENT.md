# Deployment

## Run locally

```bash
python3 -m http.server 8000
# open http://localhost:8000
```

Opening `index.html` directly also works, but serving locally is recommended
so Google Fonts and the 3D stage load reliably.

## GitHub Pages

1. GitHub → repo → **Settings → Pages**
2. **Build and deployment → Source:** Deploy from a branch
3. **Branch:** `main`, folder `/ (root)`
4. Save. The site is live at `https://<owner>.github.io/mrtraders_demo/`

## Other static hosts

Upload `index.html` to the web root. No build step and no server code are needed.
Works on Netlify, Vercel, Cloudflare Pages and ordinary shared hosting.

## Before launch checklist

- [ ] Replace the 31 sample products with real products, specs and prices
- [ ] Replace the placeholder phone, email and address
- [ ] Set the real warranty tiers (3 / 5 / 10 years)
- [ ] Add real client logos, projects and case studies
- [ ] Add favicon, meta description and social sharing image
- [ ] Test the quote copy / download buttons and the contact form end to end
- [ ] Test the 3D drag-to-rotate on desktop and mobile
