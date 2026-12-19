# Direct Leads — official website

Official marketing site for **Direct Leads** — hand-verified B2B lead lists for Indian
digital marketing agencies, web design studios and SaaS teams.

Pure static HTML, CSS and JavaScript. No frameworks, no build step, no backend, no paid
services, no tracking. Deploys free on **GitHub Pages** or **Netlify**.

## Files

```
index.html                  Single-page site (all sections)
styles.css                  All styles (mobile-first)
script.js                   Nav, FAQ accordion, WhatsApp links, reveal animations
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

## 1. Before you publish — add your WhatsApp number

Open `script.js`. The very first thing in the file is:

```js
const WHATSAPP_NUMBER = "";
```

Fill in your WhatsApp number in international format, digits only — country code first,
no `+`, no spaces, no dashes. Example:

```js
const WHATSAPP_NUMBER = "919876543210";
```

Every **WhatsApp us** button on the page then points to `https://wa.me/<your-number>` with
a ready-made message. If you leave it empty, the buttons still work — they open WhatsApp
with the message pre-filled and let the visitor pick the chat.

> Do not add a phone number anywhere else on the page — all WhatsApp buttons read this one
> constant.

## 2. Deploy free on GitHub Pages

The site already lives in this repository on the `main` branch.

1. On GitHub, open the repository → **Settings** → **Pages**.
2. Under **Build and deployment**:
   - **Source**: *Deploy from a branch*
   - **Branch**: `main` · **Folder**: `/ (root)`
3. Click **Save**. GitHub builds the site in about a minute.
4. Your site is live at: `https://<your-username>.github.io/<repository-name>/`
   (for this repo: `https://narzaryunder-source.github.io/Direct-leads/`).

**Note:** GitHub Pages on the free plan needs the repository to be **public**
(or a paid GitHub plan for private repos). If the repo is private, either switch it to
public in **Settings → General → Danger Zone → Change repository visibility**, or use
Netlify below — Netlify works with a private repo.

Every push to `main` redeploys automatically.

## 3. Deploy free on Netlify (drag-and-drop, no account setup needed beyond sign-in)

1. Go to <https://app.netlify.com/drop>.
2. Drag the **folder that contains `index.html`** (i.e. this site folder) onto the page.
3. Netlify gives you a free `*.netlify.app` URL in seconds.
4. Optional: **Site settings → Change site name** to something like `directleads`.
   Optional: **Domain management → Add custom domain** later.

No build command, no publish directory settings required — it is plain static HTML.

## 4. Updating content

- **Samples:** replace `assets/samples/gyms.xlsx` / `salons.xlsx` (keep the same file names),
  or point the card links in `index.html` (section `#sample`) at new files.
- **WhatsApp:** change `WHATSAPP_NUMBER` at the top of `script.js`.
- **Email:** the address is `narzarymahonmohan@gmail.com` — update the `mailto:` links in
  `index.html` if it ever changes.
- **Links:** LinkedIn (`https://www.linkedin.com/in/mohan-narzarymahon-6675a0457`) and the
  dental-clinic Google Sheet link are in `index.html`.
- **Social preview:** `og:image` / `twitter:image` point at
  `https://narzaryunder-source.github.io/Direct-leads/assets/banner.png`. If you deploy on
  a different domain, update those two meta tags (plus `og:url`) in the `<head>`.

## Checklist for a release

- [ ] `WHATSAPP_NUMBER` filled in `script.js`
- [ ] `og:url` / `og:image` / `twitter:image` match your final domain
- [ ] All three sample links open (Google Sheet in a new tab; gyms/salons `.xlsx` download)
- [ ] Email + WhatsApp buttons work on phone and desktop
- [ ] No prices, no placeholder text, no analytics/tracking scripts

## Tech notes

- **Fonts:** Plus Jakarta Sans (500/600/700/800) from Google Fonts.
- **Colours:** navy `#0B1F3A` page · `#122E54` cards · gold `#D9A648` accents · soft white
  `#F5F8FC` headings · muted blue-grey `#A8B8CE` body.
- **Accessibility:** semantic landmarks (`header`, `main`, `section`, `footer`), one `<h1>`,
  skip link, keyboard-accessible menu and FAQ accordion (`aria-expanded` / `aria-controls`),
  visible focus outlines, WCAG AA colour contrast.
- **Performance:** no libraries, system-friendly CSS, lazy-loaded images below the fold,
  `defer`red script — lightweight enough for Lighthouse 90+ on performance.
- **No** analytics, tracking pixels, contact forms or backend of any kind.