# Deployment

## Run locally

```bash
python3 -m http.server 8000
# open http://localhost:8000
```

Opening `index.html` directly also works, but serving locally is recommended
so Google Fonts and the product images load reliably.

## GitHub Pages

1. GitHub → repo → **Settings → Pages**
2. **Build and deployment → Source:** Deploy from a branch
3. **Branch:** `main`, folder `/ (root)`
4. Save. The site is live at `https://<owner>.github.io/mrtraders_demo/`

## Other static hosts

Upload `index.html` to the web root. No build step and no server code are needed.
Works on Netlify, Vercel, Cloudflare Pages and ordinary shared hosting.

## Before launch checklist

- [ ] Confirm the 16 catalogue products, specs and warranty details are current
- [ ] Confirm phone (0328-2100028), email and address shown on the site
- [ ] Confirm no prices appear anywhere on the site (quotes are on WhatsApp)
- [ ] Check favicon, meta description and social sharing image
- [ ] Test every WhatsApp button and the contact form end to end
- [ ] Test hover-flip cards and the mobile menu on desktop and mobile
