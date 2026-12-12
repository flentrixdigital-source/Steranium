# Steranium website

Static site — plain HTML/CSS/JS. No build step. Upload the folder and it works.

## Files
- `index.html` — all page content
- `assets/css/style.css` — design
- `assets/js/main.js` — animations, globe, wave, form, testimonials list
- `assets/js/land.js` — world map dots for the globe
- `assets/img/` — images (cut from the Figma design)

## Host on your domain (pick one)

**A. Netlify (easiest, free)**
1. Go to app.netlify.com/drop
2. Drag the `steranium-website` folder in
3. Site settings → Domain management → Add your domain → follow DNS steps

**B. Cloudflare Pages (free, fast)**
1. Pages → Create → Upload assets → upload the folder
2. Custom domains → add your domain

**C. Existing hosting (cPanel / Hostinger / GoDaddy)**
1. File Manager → `public_html`
2. Upload everything inside `steranium-website` (keep the `assets` folder)

## Before going live — TODO
- [x] Contact form connected to Formspree (xljnjzpq). Confirm the activation email from Formspree.
- [ ] Real email, phone, address, hours (Contact section)
- [ ] Testimonials: replace "Client" names in `assets/js/main.js` (REVIEWS)
- [ ] Social links in footer (`href="#"`)
- [ ] Domain in `<link rel="canonical">`, `og:image` and JSON-LD (now `www.steranium.com`)
- [ ] Higher-quality project / logo images (current ones are cut from Figma)
- [ ] Privacy Policy + Terms pages
- [ ] Blog cards + "Read More" buttons point to `#` sections — link to real pages
