# Virima marketing site

Mobile-first marketing site for Virima: Trusted Runtime Truth, ViVID service maps, public pricing, and frictionless trial and demo forms. Built with Vite, React, TypeScript, and Tailwind CSS. The production build is a static `dist/` folder ready for Netlify.

## Local development

Requires Node.js 20 or newer.

```bash
npm install
npm run dev
```

Vite serves the app at `http://127.0.0.1:5173`.

## Production build

```bash
npm run build
npm run preview
```

`npm run build` typechecks, then writes the static site to `dist/`. Preview serves that folder at `http://127.0.0.1:4173`.

## Deploy on Netlify

1. Push this repository to GitHub.
2. In Netlify, choose **Add new site → Import an existing project** and select the repo.
3. Netlify reads `netlify.toml`:
   - Build command: `npm run build`
   - Publish directory: `dist`
   - SPA fallback: `/*` → `/index.html` with status `200`
4. Deploy. No extra build settings are required.

Forms are detected at build time from the hidden HTML stubs in `index.html`. The visible React forms post to the same names:

| Form | `name` | Page |
| --- | --- | --- |
| 60-minute first map | `free-trial` | `/free-trial` |
| Tailored demo | `demo-request` | `/demo` |
| CMDB maturity quick-check | `cmdb-maturity` | `/maturity` |

Each form includes `data-netlify="true"`, a hidden `form-name` input, and a honeypot field. After a successful post, the page shows a confirmation instead of navigating away. In the Netlify UI, open **Forms** to read submissions.

## Routes

| Path | Page |
| --- | --- |
| `/` | Nine-section homepage |
| `/platform` | Discovery, CMDB, and ViVID |
| `/customers` | Stories, ratings, and the EMA quote |
| `/case-studies` | Redirects to `/customers` |
| `/pricing` | Plans, asset estimator, comparison, FAQ |
| `/free-trial` | 60-minute first-map request |
| `/demo` | Demo request |
| `/maturity` | Six-question CMDB quick-check |

## Product facts used on the site

Copy follows Virima’s public product pages: Business Pro at **$395/mo ($4,740/yr)** for **2,000 assets included** (expandable to 6,000), Enterprise as a custom quote, and discovery, CMDB, ViVID service mapping, and ITAM included in both plans. Customer quotes and the EMA line are the published citations. Ratings shown are **4.6/5 on Capterra** and **4.5/5 on Gartner Peer Insights**. Security marks are SOC 2 Type 2, ISO/IEC 27001:2022, and ISO/IEC 27017:2015.

The ViVID map on the homepage is a labeled Consumer Lending sample topology, not a live environment.
