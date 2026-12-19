# Direct Leads — official website

Official marketing site for **Direct Leads** — hand-verified B2B lead lists for Indian
digital marketing agencies, web design studios and SaaS teams.

Pure static HTML, CSS and JavaScript. No frameworks, no build step, no backend, no paid
services, no tracking. Deploys free on **Netlify** (connected to this GitHub repo) or
**GitHub Pages**.

**Live site:** https://directleads.netlify.app

## Files

```
index.html                  Single-page homepage (all sections, incl. Lead packs)
order.html                  Lead Order page — the order form (no backend, mailto + WhatsApp)
styles.css                  All styles (mobile-first — homepage + order page)
script.js                   Shared: nav, FAQ accordion, WhatsApp links, reveal animations
order.js                    Order page: pack preselect, validation, mailto builder, WhatsApp order
assets/
  logo.png                  800×800 monogram
  logo-round.png            Round monogram (header, footer, apple-touch-icon)
  banner.png                1584×396 social share / Open Graph banner
  favicon.ico / favicon.png Favicon
  samples/gyms.xlsx         10 verified gyms — Mumbai & Pune (free sample)
  samples/salons.xlsx       10 verified salons — Mumbai & Pune (free sample)
README.md                   This file
```

`tools/` (optional, not needed for deploy) holds the Python scripts that generated the
logo, banner and the two sample spreadsheets.

## Lead packs & the order page

| Pack | Leads | Price | Delivery |
|---|---|---|---|
| **Starter Trial** | 50 verified leads | ₹800 | 24 hours |
| **Growth** *(most popular)* | 100 verified leads | ₹1,500 | 24–48 hours |
| **Scale** | 200 verified leads | ₹2,500 | 24–48 hours |

- The homepage **Lead packs** section links each card to `order.html?pack=50`, `?pack=100`
  or `?pack=200` — the order page preselects the matching pack from the query string.
- `order.html` is a plain HTML form. On submit, `order.js` validates the required fields
  and opens a pre-filled **mailto:** to `narzarymahonmohan@gmail.com` with subject
  `Lead order — {pack} — {niche} — {city}` and a neatly formatted body.
- **“Send the same order on WhatsApp”** reuses the same `WHATSAPP_NUMBER` constant from
  `script.js`; the button hides itself when that constant is empty.
- No prices appear in the hero — prices live only on the Lead packs section and order page.

## 1. WhatsApp number

Open `script.js`. The first constant in the file is the single source of truth for every
WhatsApp button on both pages:

```js
const WHATSAPP_NUMBER = "916001677718";
```

Use international format, digits only — country code first, no `+`, no spaces, no dashes.
Leave it empty (`""`) to hide the WhatsApp order button on the order page (the other
WhatsApp buttons then open WhatsApp with the message pre-filled).

## 2. Deploy free on Netlify (recommended — already wired to GitHub)

This repository is connected to Netlify, so **every push to `main` deploys automatically**
(usually 30–60 seconds). No manual step is needed.

To set it up again from scratch: Netlify dashboard → **Add new site → Import an existing
project** → GitHub → `narzaryunder-source/Direct-leads` → **Build command:** leave empty →
**Publish directory:** `.` → **Deploy site**.

Drag-and-drop alternative: <https://app.netlify.com/drop> — drag the site folder (or its
zip) onto the page. With drag-and-drop, drag the folder again after each change.

## 3. Deploy free on GitHub Pages

1. On GitHub: repository → **Settings** → **Pages**.
2. **Source:** *Deploy from a branch* · **Branch:** `main` · **Folder:** `/ (root)` → **Save**.
3. Live at `https://narzaryunder-source.github.io/Direct-leads/`.

GitHub Pages on the free plan needs the repository to be **public** (it is).

## 4. Updating content

- **Pack prices / names:** edit the three `.pack-card` blocks in `index.html` (section
  `#packs`) **and** the `PACKS` map + radio labels in `order.js` / `order.html`.
- **Samples:** replace `assets/samples/gyms.xlsx` / `salons.xlsx` (keep the file names), or
  point the sample card links in `index.html` (section `#sample`) at new files.
- **WhatsApp:** change `WHATSAPP_NUMBER` at the top of `script.js`.
- **Email:** `narzarymahonmohan@gmail.com` — update the `mailto:` links in `index.html` and
  `order.html`, and `MAIL_TO` in `order.js`.
- **Social preview:** `og:url`, `og:image` and `twitter:image` in both HTML files use
  `https://directleads.netlify.app/...`. Update them if you move to a custom domain.
- **Colours / design tokens:** all at the top of `styles.css` in `:root` (`--navy`,
  `--gold`, etc.).

## Checklist for a release

- [ ] `WHATSAPP_NUMBER` filled in `script.js`
- [ ] `og:url` / `og:image` / `twitter:image` match your final domain
- [ ] All three sample links open (Google Sheet in a new tab; gyms/salons `.xlsx` download)
- [ ] Email + WhatsApp buttons work on phone and desktop
- [ ] Order page: `?pack=50/100/200` preselects the right pack; submit opens a pre-filled
      email; WhatsApp order button appears (hidden while `WHATSAPP_NUMBER` is empty)
- [ ] Prices appear only in the Lead packs section and on the order page
- [ ] No placeholder text, no analytics/tracking scripts

## Tech notes

- **Fonts:** Plus Jakarta Sans (500/600/700/800) from Google Fonts.
- **Colours:** deep navy `#0B1F3A` page · `#122E54` cards · gold `#D9A648` accents · soft
  white `#F5F8FC` headings · muted blue-grey `#A8B8CE` body, with layered gold/blue glows
  and a fading 48px grid for depth.
- **Accessibility:** semantic landmarks (`header`, `main`, `section`, `footer`), one `<h1>`
  per page, skip link, keyboard-accessible menu and FAQ accordion (`aria-expanded` /
  `aria-controls`), visible focus outlines, labelled form fields, WCAG AA colour contrast.
- **Performance:** no libraries, lazy-loaded images below the fold, `defer`red scripts,
  lightweight SVG sprite icons — fast enough for Lighthouse 90+.
- **No** analytics, tracking pixels, contact-form backends or third-party scripts beyond
  the Google Fonts stylesheet.