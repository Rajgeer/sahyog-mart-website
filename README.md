# Sahyog Mart Website

Responsive Hindi-first static marketing website built with React, Vite and Material UI.

## Included
- Responsive landing page with desktop navigation and mobile menu drawer (navigation links and WhatsApp action are inside the mobile menu)
- Updated user-provided Sahyog Mart logo in optimized WebP format
- Locally bundled SVG illustrations for General Store, Grocery Store, fruits and vegetables
- No third-party image URLs or remote web-font dependency; images remain available offline
- CSS reveal, hover, floating and smooth-scroll effects with reduced-motion support
- WhatsApp contact and shopkeeper enquiry links
- Contact details and starter Privacy, Terms and Refund policy pages
- GitHub Pages deployment configuration

## Contact configuration
Edit the constants near the top of `src/App.jsx` if details change:

```js
const PHONE = '8676010648'
const WHATSAPP = '918676010648'
const EMAIL = 'rajgeerpaswan123@gmail.com'
const AREA = 'बहादुरपुर प्रखंड, दरभंगा, बिहार'
```

## Run locally
Install Node.js LTS. Open a terminal in this folder and run:

```bash
npm install
npm run dev
```

Open the local URL shown by Vite (usually `http://localhost:5173/`).

## Build and preview

```bash
npm run build
npm run preview
```

## Publish to GitHub Pages
1. Create a public GitHub repository, for example `sahyog-mart-website`.
2. Upload the contents of this folder (not the containing folder itself) to the repository's main branch.
3. On your computer, open a terminal in this folder and run:

```bash
npm install
npm run deploy
```

4. In GitHub repository Settings → Pages, select `Deploy from a branch`, branch `gh-pages`, folder `/ (root)` if it is not already selected.
5. The initial site URL will be `https://YOUR-GITHUB-USERNAME.github.io/sahyog-mart-website/`.

## Connect sahyogmart.in later
After the GitHub Pages site is live, add `sahyogmart.in` as the custom domain in repository Settings → Pages and configure the DNS records at Hostinger exactly as GitHub Pages instructs. Enable HTTPS after DNS verification. Do not guess DNS values from unrelated tutorials.

## Important before accepting real orders
- Policy pages are starter drafts, not legal advice. Review them for the actual operating model and applicable Indian laws before live sales, payments or donations.
- The website is currently an enquiry/marketing site. It does not have a live product catalogue, stock system, checkout, payment gateway, delivery tracking or customer database.
- All illustrations and the Sahyog Mart logo are bundled locally. The page does not depend on external image hosts.
- Keep social-help contributions and business revenue separately accounted for. Review legal and tax requirements before collecting public donations.
