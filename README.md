# Chaitanya ASTRA

**Aerospace Technologies and Research Applications**

The official web application for **Chaitanya ASTRA**, the student-led aerospace and space technology club at Chaitanya Bharathi Institute of Technology (CBIT), Hyderabad. Built with Next.js App Router, scroll-driven WebP canvas sequences, a sandboxed 3D Spline showcase, and a hardened serverless contact gateway.

[![CI](https://github.com/ifrahanjum/chaitanyaastra/actions/workflows/ci.yml/badge.svg)](.github/workflows/ci.yml)
![Next.js](https://img.shields.io/badge/Next.js-16.5.3-000000?style=flat-square&logo=nextdotjs&logoColor=white)
![React](https://img.shields.io/badge/React-19.2.4-000000?style=flat-square&logo=react&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-5-000000?style=flat-square&logo=typescript&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4.3.5-000000?style=flat-square&logo=tailwindcss&logoColor=white)

Live site: [chaitanyaastra.vercel.app](https://chaitanyaastra.vercel.app)

---

## What the Project Does

This website presents Chaitanya ASTRA's three technical wings, competition achievements, flagship events, team leadership, photo archive, sponsorship brochure, and contact form in a high-contrast pure black-and-white (`#000000` / `#ffffff`) rectangular design system.

### Key Features

- **Scroll-driven aerospace sequences:** Interactive canvas animations backed by 650 optimized WebP frames across **RPL** (263 frames), **SAT** (279 frames), and **DART** (108 frames), with concurrent preloading, GPU decode timeouts, DPR clamping (`<= 2`), mobile frame skipping (`< 768px`), and graceful fallback/retry UI.
- **Interactive home wing switcher:** Switch directly between `RPL`, `SAT`, and `DART` animations from the landing hero, with optical text centering and legibility scrims across desktop and mobile.
- **Technical wings & cross-navigation:** Dedicated pages for `/wings`, `/rpl`, `/sat`, and `/dart` featuring stacking subsystem discipline cards and bottom cross-navigation between wings.
- **Grouped gallery & accessible lightbox:** 13 curated event/competition collections with live category filtering, collection counts, empty-state handling, keyboard navigation (`Escape`, `ArrowLeft`, `ArrowRight`), scroll locking (synced with Lenis), and `Tab` focus trapping/restoration.
- **Mobile-responsive 3D showcase:** Sandboxed Spline 3D drone and wordmark intro on `/team` with scroll parallax, scaled proportionally for phones and tablets with seamless pure-black edge blending and validated `postMessage` wheel forwarding on desktop.
- **Hardened contact gateway (`POST /api/join`):** Same-origin and `Sec-Fetch-Site` CSRF checks, strict single-line/CRLF/zero-width/email validation, sliding-window rate limiting with flood-eviction resistance, payload size limits (`16 KB`), HTTPS-only redirect validation (SSRF protection), and HTML login-page rejection for Google Apps Script webhooks.
- **Production hardening:** Route-scoped Content Security Policy (`unsafe-eval` excluded in production), HSTS in production, immutable caching for WebP sequences, `stale-while-revalidate` caching for images/brochure PDF, `X-Powered-By` disabled, and automated security/regression tests.

---

## Tech Stack

| Layer | Technology | Version |
|---|---|---|
| Framework | Next.js (App Router, Turbopack) | `16.5.3` |
| UI Runtime | React / React DOM | `19.2.4` |
| Language | TypeScript | `5.x` |
| Styling | Tailwind CSS | `4.3.5` |
| Typography | `Questrial` (`next/font/google`) + system monospace | Built-in |
| Motion & Scroll | `framer-motion` / `lenis` | `12.42.2` / `1.3.32` |
| Icons | `lucide-react` | `1.97.0` |
| Testing | Node.js built-in test runner (`node --test`) | Node `22+` |
| CI | GitHub Actions ([ci.yml](.github/workflows/ci.yml)) | Ubuntu / Node `22` |

---

## Getting Started

### Prerequisites

- **Node.js `22+`** (matches CI in [.github/workflows/ci.yml](.github/workflows/ci.yml))
- **npm** (included with Node.js)

### Installation

```bash
git clone https://github.com/ifrahanjum/chaitanyaastra.git
cd chaitanyaastra
npm ci
```

### Environment Variables

Copy [.env.example](.env.example) to `.env.local` and fill in values as needed:

```bash
cp .env.example .env.local
```

On Windows PowerShell:

```powershell
Copy-Item .env.example .env.local
```

| Variable | Required | Purpose |
|---|---|---|
| `NEXT_PUBLIC_SITE_URL` | Recommended | Canonical URL for `metadataBase`, Open Graph tags, `robots.txt`, and `sitemap.xml` (defaults to `https://chaitanyaastra.vercel.app`). |
| `JOIN_WEBHOOK_URL` | For form delivery | HTTPS webhook endpoint (e.g., Google Apps Script Web App) called by `POST /api/join`. Must be a public `https://` URL. |
| `JOIN_WEBHOOK_SECRET` | Optional | Shared secret forwarded in the JSON body (`secret`) on the initial `POST` so the receiving webhook can authenticate requests. |

> Never commit `.env.local` to git. It is already ignored in [.gitignore](.gitignore) while `.env.example` stays tracked.

### Run Locally

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

### Available Scripts

| Command | Description |
|---|---|
| `npm run dev` | Starts the Next.js development server (Turbopack). |
| `npm run build` | Builds the optimized production bundle. |
| `npm run start` | Serves the production build locally. |
| `npm run lint` | Runs ESLint across the repository. |
| `npx tsc --noEmit` | Type-checks the codebase without emitting files. |
| `npm test` | Runs all unit, security, and regression tests in `tests/`. |

---

## Routes & Endpoints

### Pages

| Route | Description |
|---|---|
| `/` | Hero sequence with `RPL` / `SAT` / `DART` switcher and mission overview sections. |
| `/wings` | Overview of the three technical wings. |
| `/rpl` | Rocket Propulsion Laboratory sequence, subsystems, and cross-wing links. |
| `/sat` | Team Satellite (ASTRASAT) sequence, subsystems, and cross-wing links. |
| `/dart` | Team DART sequence, subsystems, and cross-wing links. |
| `/work` | About cards, domains, achievements, events, COSMOCON 2025 program, and key stats. |
| `/gallery` | Grouped photo archive with category filters and accessible lightbox. |
| `/team` | Responsive 3D Spline drone intro, 2026-27 Core Committee, and team overview. |
| `/sponsors` | Sponsorship brochure download (`public/brochure/final-brochure-astra.pdf`) and sponsor logos. |
| `/contact` | Direct contact links and validated message form. |

Legacy paths (`/about`, `/competitions`, `/events`, `/projects`, `/join`) issue permanent `308` redirects to their canonical routes.

### API Endpoints

| Method & Path | Purpose | Source |
|---|---|---|
| `GET /api/health` | Lightweight uptime probe returning `{ status: "ok", service: "astra", timestamp }` with `Cache-Control: no-store`. | [route.ts](app/api/health/route.ts) |
| `POST /api/join` | Validates and forwards contact submissions as JSON to `JOIN_WEBHOOK_URL` (`201` on success, `400` validation, `403` origin/CSRF, `413` oversized, `415` content type, `429` rate limit, `502` upstream failure, `503` unconfigured webhook). | [route.ts](app/api/join/route.ts) |

SEO endpoints `/robots.txt` and `/sitemap.xml` are generated via [robots.ts](app/robots.ts) and [sitemap.ts](app/sitemap.ts).

---

## Project Structure

<details>
<summary><strong>Click to expand folder structure</strong></summary>

```text
astra/
├── .github/workflows/ci.yml        # GitHub Actions pipeline (lint, tsc, test, build)
├── app/
│   ├── api/
│   │   ├── health/route.ts         # GET /api/health status endpoint
│   │   └── join/route.ts           # POST /api/join hardened contact webhook proxy
│   ├── contact/                    # Contact page & route metadata layout
│   ├── dart/                       # Team DART page & route metadata layout
│   ├── gallery/page.tsx            # Grouped photo archive data & page
│   ├── rpl/                        # RPL page & route metadata layout
│   ├── sat/                        # Team Satellite page & route metadata layout
│   ├── sponsors/page.tsx           # Sponsorship brochure & previous sponsors
│   ├── team/page.tsx               # Spline 3D intro & Core Committee
│   ├── wings/page.tsx              # Technical wings landing page
│   ├── work/page.tsx               # About, teams, achievements, events & COSMOCON
│   ├── about|competitions|events|projects|join/page.tsx  # 308 legacy redirects
│   ├── error.tsx / global-error.tsx / not-found.tsx      # Error & 404 boundaries
│   ├── globals.css                 # Design tokens, layout, responsive & button styles
│   ├── layout.tsx                  # Root layout, Questrial font, metadata & shell
│   ├── robots.ts / sitemap.ts      # SEO metadata routes
│   └── page.tsx                    # Home page
├── components/
│   ├── CanvasSequence.tsx          # Canvas renderer, RunwayLoader & retry fallback
│   ├── HeroScroll.tsx              # RPL / Home scroll-driven hero
│   ├── DroneScroll.tsx             # DART light-mode scroll-driven hero
│   ├── SatelliteScroll.tsx         # SAT scroll-driven hero
│   ├── SplineDrone.tsx             # Sandboxed responsive Spline iframe wrapper
│   ├── GalleryExplorer.tsx         # Filter bar, photo grids & focus-trapped lightbox
│   ├── SubsystemStack.tsx          # Stacking discipline cards for wing pages
│   ├── WingCrossNav.tsx            # Cross-navigation between the other two wings
│   ├── Navbar.tsx / Footer.tsx     # Global navigation, mobile drawer & footer icons
│   ├── ScrollArrow.tsx / ScrollToTop.tsx
│   ├── StatsCounter.tsx            # Reduced-motion-safe animated counters
│   └── ui/
│       ├── Crosshair.tsx           # Custom canvas crosshair cursor
│       ├── image-reveal.tsx        # Work list with clamped desktop hover preview
│       ├── runway-loader.tsx       # Pure B&W polygonal aircraft progress loader
│       └── stacking-cards.tsx      # Scroll-linked stacking card primitives
├── hooks/
│   ├── useImagePreloader.ts        # Concurrent WebP frame preloader & cache
│   └── useCanvasSequence.ts        # DPR-clamped canvas draw & lerp loop
├── lib/
│   ├── join-security.ts            # CSRF, IP extraction, SSRF-safe redirects & HTML rejection
│   ├── rate-limit.ts               # Flood-resistant in-memory sliding-window limiter
│   ├── validation.ts               # Input sanitization, CRLF/zero-width & email checks
│   ├── scroll.tsx                  # Lenis smooth scroll synced with scroll-lock class
│   └── utils.ts                    # Classname merge helper
├── public/
│   ├── brochure/                   # Compressed sponsorship brochure PDF (5.5 MB)
│   ├── homesequence/               # 263 WebP frames (RPL / Home)
│   ├── dronesequence/              # 108 WebP frames (DART)
│   ├── satellitesequencev2/        # 279 WebP frames (SAT)
│   ├── img/                        # Logos, hero backgrounds, gallery & social photos
│   └── spline/drone.html           # Exported Spline scene (SRI-pinned runtime)
├── tests/
│   ├── security-and-server.test.mjs
│   └── adversarial-regression.test.mjs
├── next.config.ts                  # CSP, HSTS, security & caching headers
├── .env.example                    # Documented environment variable template
└── .vercelignore                   # Excludes local archives & backup folders on deploy
```

</details>

---

## Testing & Verification

Run the same checks enforced by [CI](.github/workflows/ci.yml):

```bash
npm run lint
npx tsc --noEmit
npm test
npm run build
```

The test suite (`39` tests) covers input validation, rate-limit eviction resistance, CSRF/IP/SSRF webhook guards, Windows-safe static server hardening, asset integrity, internal link resolution, and key UI/hook invariants.

> **Deployment note:** `lib/rate-limit.ts` uses an in-memory `Map` per server instance. For globally shared rate limiting across serverless instances, replace it with a shared backing store (such as Upstash Redis).

---

## Deployment

This project is designed for deployment on **Vercel**:

1. Connect the GitHub repository in Vercel (Next.js settings are auto-detected).
2. Configure `NEXT_PUBLIC_SITE_URL`, `JOIN_WEBHOOK_URL`, and `JOIN_WEBHOOK_SECRET` under **Settings > Environment Variables**.
3. Deploy from `main`. Every subsequent push to `main` triggers CI and redeploys automatically.

[.vercelignore](.vercelignore) excludes archival folders (`backup-sequences/`, `backup-static/`, `*.zip`, and the raw uncompressed brochure PDF) from CLI deployments.

---

## Who Maintains & Contributes

Maintained by **Chaitanya ASTRA** (Department of Mechanical Engineering, CBIT, Hyderabad).

- Email: [chaitanyaastra_cc@cbit.ac.in](mailto:chaitanyaastra_cc@cbit.ac.in)
- Website: [chaitanyaastra.vercel.app](https://chaitanyaastra.vercel.app)
- Instagram: [@chaitanyaastra](https://www.instagram.com/chaitanyaastra/)
- LinkedIn: [Chaitanya ASTRA](https://in.linkedin.com/company/chaitanya-astra-cbit)
- Linktree: [linktr.ee/chaitanyaastra](https://linktr.ee/chaitanyaastra)
- Web development: [Ifrah Anjum](https://www.linkedin.com/in/ifrahanjum/)

To propose a change, open a branch from `main`, keep edits aligned with the pure `#000000` / `#ffffff` zero-radius design system, ensure `npm run lint`, `npx tsc --noEmit`, `npm test`, and `npm run build` all pass, and open a pull request on GitHub.

## Support & Licensing

For questions, sponsorship inquiries, or collaboration requests, use the [contact page](https://chaitanyaastra.vercel.app/contact) or email [chaitanyaastra_cc@cbit.ac.in](mailto:chaitanyaastra_cc@cbit.ac.in).

No separate `LICENSE` file is currently included in this repository; all club branding, media, and copy belong to Chaitanya ASTRA unless otherwise stated.
