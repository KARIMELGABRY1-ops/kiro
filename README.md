# KIRO Creative Agency — services storefront

Static multi-page site (HTML/CSS/JS, no build step) for KIRO Creative Agency: design and page identity for teachers, organic only (no paid ads).

## Pages

- `index.html` — the store: packages with published EGP prices, individual services, reels, notebook formatting, poster calculator, work gallery, FAQ, WhatsApp quote form.
- `packages.html`, `services.html`, `reels.html`, `notes.html` — the catalog pages.
- `calc.html` — poster price calculator (tiers: 150 / 100 / 75 EGP per poster).
- `order.html` — quote form that opens a prefilled WhatsApp message; nothing is stored on the site.
- `work.html` — portfolio with a lightbox (keyboard arrows, Esc).
- `faq.html`, `privacy.html`, `terms.html` — questions and legal pages.
- `login.html`, `signup.html`, `account.html` — teacher accounts on Supabase. Currently dormant: not linked from the storefront and marked `noindex`; kept for phase 2. Database schema in `schema.sql`.
- `404.html` — GitHub Pages 404.

## Stack

- `styles.css` — the design system (dark/light via `data-theme`, RTL/LTR).
- `i18n.js` — Arabic ↔ English layer (text dictionary plus per-element `data-en`; new pages carry their own English with `data-en`).
- `script.js`, `next-teachers.js` — interactions: calculator, quote form, the 2027 and worked-with strips.
- `assets/fonts` — self-hosted Cairo and Amiri (Arabic subsets). No third-party requests.
- `assets/css/upgrade.css`, `assets/js/upgrade.js` — sticky mobile WhatsApp CTA, back-to-top button, skip link.

## SEO

Every public page has a canonical URL, Open Graph image (so WhatsApp and social shares show a preview), `theme-color`, and font preloads. `sitemap.xml` and `robots.txt` are at the root; `index.html` carries ProfessionalService JSON-LD and `faq.html` carries FAQPage JSON-LD.

## Quality gate

`predeploy.py` checks every page before deploy: charset, local link targets, approved prices only (the money gate), and savings arithmetic. Run it locally before pushing; it must exit with `ERRORS 0`.

## Deploy

GitHub Pages serves the `main` branch root. No build step.
