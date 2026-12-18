# Sherlock Investigator website

Marketing site for **Sherlock Investigator** (OPSEC Sherlock), Cryptographic Security Intelligence.

- **Front end:** React 18 + Vite
- **Back end:** Node.js + Express (serves the site and handles the contact / demo form)

## Quick start

You need Node.js 18.18 or newer.

```bash
npm install
npm run dev        # site on http://localhost:5173, API on http://localhost:3000
```

Production:

```bash
npm run build      # builds the React app into dist/
npm start          # Node serves dist/ and the API on http://localhost:3000
```

## Where to change things

| You want to change…                         | Edit this file |
|---------------------------------------------|----------------|
| **Any text on the site** (headlines, copy, pricing, FAQ, glossary, regulations, nav) | `src/content.js` |
| Prices, plan features, yearly discount, INR prices | `src/content.js` → `pricing` |
| Regulation dates and jurisdictions          | `src/content.js` → `regulationsPage.regions` |
| Logo and mascot images                      | `public/assets/` |
| Colours / layout of the new sections        | `src/styles/sections.css` |
| Colours / animations of the original sections | `src/styles/site.css` |
| What happens when someone submits the form  | `server/index.js` |

You should never need to touch the animation markup to change words.

## Project layout

```
index.html                 page shell, SEO title and description
src/
  content.js               ALL site copy lives here
  App.jsx                  page order + Home / Regulations view switch
  hooks/useSiteEffects.js  page scaling and scroll / visibility-driven animations
  components/
    Header.jsx             top navigation
    Hero.jsx               01 hero + lens-over-code animation
    Discovery.jsx          02 cryptographic discovery + inventory radar
    Context.jsx            03 contextual investigation + context graph
    Evidence.jsx           04 confidence model (Confirmed / Likely / Heuristic / AI lead)
    HowItWorks.jsx         05 scroll-driven product demos (chat, report, 119 checks)
    Research.jsx           06 Sherlock Intelligence + research funnel
    PostQuantum.jsx        07 post-quantum readiness, HNDL, NIST FIPS 203/204/205
    Leaders.jsx            08 CTO / CISO questions + Trust Centre
    Pricing.jsx            09 pricing with monthly/yearly and USD/INR toggles
    Faq.jsx                10 FAQ + glossary
    Footer.jsx             closing call to action, contact form, footer
    Regulations.jsx        Regulations page (map, table, deadline matrix, framework cards)
    RegulationsMap.jsx     world map SVG
  styles/site.css          original styles and animations
  styles/sections.css      styles for the new sections
server/index.js            Express server + /api/contact + /api/health
public/assets, public/fonts  images and bundled fonts
```

Hero, Discovery, Context, HowItWorks, Research and RegulationsMap were converted
from the original HTML. They keep inline styles so the animations look exactly
the same; the words inside them come from `content.js`.

## Contact form

The form posts to `POST /api/contact`. Each request is appended to
`data/leads.jsonl`. To get notified, set `CONTACT_WEBHOOK_URL` (copy
`.env.example` to `.env`, or set it in your host's dashboard) to a Slack,
Zapier, Make or CRM webhook. Basic validation, a honeypot field and a
per-IP rate limit are built in.

If you host the front end on a static host only (Netlify, Vercel static,
GitHub Pages), the form needs the Node server running somewhere, or point the
`fetch('/api/contact')` call in `src/components/Footer.jsx` at another endpoint.

## Deploy

**Render / Railway / any Node host**
- Build command: `npm install && npm run build`
- Start command: `npm start`
- Set `PORT` if the host does not set it for you.

**Docker**

```bash
docker build -t sherlock-site .
docker run -p 3000:3000 sherlock-site
```

**Static only** (no contact form backend): run `npm run build` and upload `dist/`.

## Before launch

See `CONTENT_NOTES.md` for the claims that must be checked against the
production build, and the placeholders that still need real values.
