<div align="center">

# RNR — Rolan's Digital HQ

**A portfolio that actually has a personality. Wild concept, right?**

[![Live Demo](https://img.shields.io/badge/See_It_Live-rolan--rnr.netlify.app-D65A35?style=for-the-badge&logo=netlify&logoColor=white)](https://rolan-rnr.netlify.app/)
[![GitHub](https://img.shields.io/badge/Source_Code-GitHub-171717?style=for-the-badge&logo=github&logoColor=white)](https://github.com/rolan-r-n-r/RNR)

<br />

[![React](https://img.shields.io/badge/React_19-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)](https://reactjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-007ACC?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Vite](https://img.shields.io/badge/Vite_6-646CFF?style=for-the-badge&logo=vite&logoColor=white)](https://vitejs.dev/)
[![Styled Components](https://img.shields.io/badge/styled--components-DB7093?style=for-the-badge&logo=styled-components&logoColor=white)](https://styled-components.com/)
[![Netlify](https://img.shields.io/badge/Netlify-00C7B7?style=for-the-badge&logo=netlify&logoColor=white)](https://www.netlify.com/)

</div>

---

## So, what even is this?

My personal portfolio — built from scratch, no templates, no *"passionate about synergising innovative solutions"* energy.

Industrial Editorial light & dark themes, real case studies across web, desktop, and mobile, and a live blog backed by the Dev.to API (plus an offline fallback so it never ships blank).

---

## Performance & quality

Checked against the build in this repo (9 Dec 2026):

| Area | What the build actually does |
|------|------------------------------|
| Code splitting | Pages and heavy components lazy-load; React, router, motion, styled-components, and Helmet get separate vendor chunks |
| Zero render-blocking `<head>` | Critical CSS (`fonts.css` + `critical.css`) and `theme-init.js` inline during prerender — zero round-trips before first paint |
| Compression | Gzip **and** Brotli files pre-generated, with `.html.{gz,br}` refreshed after prerender |
| Prerendering | `/`, `/about/`, `/projects/`, `/blog/`, `/contact/`, and all 12 `/projects/<slug>/` case studies ship as static HTML, plus `404.html` |
| Fonts & Images | Self-hosted variable `.woff2` fonts; AVIF banners (`400w`/`800w` `srcset`), 6-width hero portrait preload, and sized `288×120` Dev.to thumbnails |
| Accessibility | Skip link, focus traps with background `inert`, route-change focus handoff, `:focus-visible` rings, reduced-motion support, light/dark contrast checks |
| Security & Privacy | Strict CSP in `netlify.toml` (SHA-256 hashed `theme-init.js`, no `'unsafe-inline'` scripts), HSTS, `X-Frame-Options: DENY`, COOP/CORP, anonymous-CORS Dev.to images |

### Lighthouse

Measured against the live Netlify deploy (`https://rolan-rnr.netlify.app/`, Lighthouse v13.5.0, 9 Dec 2026):

| Page | Preset | Performance | Accessibility | Best Practices | SEO |
|------|--------|-------------|---------------|----------------|-----|
| `/` | Desktop | **99** | **100** | **100** | **100** |
| `/` | Mobile | 89 | **100** | **100** | **100** |

---

## Tech Stack

| Tool | Why I picked it |
|------|----------------|
| **React 19** | Bleeding edge. I like living dangerously. |
| **TypeScript 5.7** | Because `undefined is not a function` ruins lives. |
| **Vite 6 + Terser** | Fast builds, aggressive minification. |
| **Styled Components v6** | CSS-in-JS. Judge me. I regret nothing. |
| **Framer Motion 12** | The secret behind all the subtle transitions. |
| **React Router v7** | Trailing-slash URL routing without ceremony. |
| **React Helmet Async** | The only owner of per-page meta tags and JSON-LD. |
| **Puppeteer (build-time)** | Prerenders all 18 routes to static HTML. |
| **Dev.to API** | Live writing feed, no API key needed. |

---

## What's inside

```text
src/
├── pages/                    # Home, About, Projects (+ ProjectPage case studies), Blog, Contact, NotFound
├── components/               # Navbar (+ ThemeSwitcher), Footer, SEO, ResumeDownload, BlogCard, primitives
├── data/                     # brand.json, projects.ts, faq.ts, devto-fallback.json
├── hooks/                    # Focus trap, scroll lock, background inert, Dev.to cache, media query
├── utils/                    # devto.ts, site.ts, routes.ts
├── styles/                   # fonts.css, critical.css, surfaces.ts, theme.tsx
└── assets/                   # Self-hosted .woff2 fonts + AVIF project artwork (400w/800w)
```

---

## Build pipeline

`npm run build` runs `tsc -b`, Vite + Terser, and `postbuild`:

1. `scripts/generate-sitemap.mjs` writes `build/sitemap.xml` from per-route git commit dates.
2. `scripts/prerender.mjs` renders all 18 routes, inlines styled-components CSS, critical CSS, and `public/theme-init.js`, and refreshes `.html.{gz,br}`.
3. `scripts/verify-build.mjs` verifies crawlable SEO tags, `404.html` contracts, zero render-blocking `<head>` assets, CSP SHA-256 hash parity, and compressed shell freshness.

Security headers, CSP, legacy resume redirects, and the 404 fallback live in `netlify.toml`.

### Checks

```bash
npx tsc -b --force   # TypeScript build check
npm run lint         # ESLint (flat config)
npm test             # Vitest (16 tests across 4 files)
npm run build        # type check → bundle → sitemap + prerender + verify
```

GitHub Actions (`.github/workflows/ci.yml`) runs those four steps on every push to `master` and pull request.

---

## Run it yourself

**You'll need:** Node.js 20+ and the urge to poke around someone else's code.

```bash
git clone https://github.com/rolan-r-n-r/RNR.git
cd RNR

npm install
npm run dev
```

Open `http://localhost:5173` and you're in.

```bash
npm run preview  # preview the production build locally
```

> **Heads up:** `npm run build` uses Chrome/Chromium for prerendering (auto-detected, or set `CHROME_PATH`). `npm run dev` doesn't need it.

### Environment setup

```bash
cp .env.example .env.local
```

Set `VITE_DEVTO_USERNAME` to point the blog at a Dev.to handle (defaults to `rolan_r_n_r`). Production values belong in the Netlify dashboard.

---

## Let's connect

- **Portfolio** — [rolan-rnr.netlify.app](https://rolan-rnr.netlify.app/)
- **GitHub** — [@rolan-r-n-r](https://github.com/rolan-r-n-r)
- **LinkedIn** — [rolan-lobo](https://www.linkedin.com/in/rolan-lobo/)
- **Blog** — [dev.to/rolan_r_n_r](https://dev.to/rolan_r_n_r)
- **Email** — [rolanlobo901@gmail.com](mailto:rolanlobo901@gmail.com)
- **Based in** — India

---

<div align="center">

*Made with care, an embarrassing amount of coffee, and way too many `console.log`s — which are now gone in prod, RIP.*

**— Rolan**

If you liked it, a star goes a long way.

</div>
