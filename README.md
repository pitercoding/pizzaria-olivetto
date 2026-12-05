# Pizzaria Olivetto

A responsive website for a fictional wood-fired pizzeria in downtown Rio de Janeiro, with an online reservation form, opening-hours validation and per-page SEO. Built as a portfolio project with Next.js and Tailwind CSS.

[![CI](https://github.com/pitercoding/pizzaria-olivetto/actions/workflows/ci.yml/badge.svg)](https://github.com/pitercoding/pizzaria-olivetto/actions/workflows/ci.yml)
[![License: MIT](https://img.shields.io/badge/license-MIT-blue.svg)](LICENSE)
![Next.js 16](https://img.shields.io/badge/Next.js-16-000000?logo=nextdotjs&logoColor=white)
![React 19](https://img.shields.io/badge/React-19-149ECA?logo=react&logoColor=white)
![Tailwind CSS 4](https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?logo=tailwindcss&logoColor=white)
![Tested with Vitest](https://img.shields.io/badge/tested_with-Vitest-6E9F18?logo=vitest&logoColor=white)
[![Deployed on Vercel](https://img.shields.io/badge/deployed_on-Vercel-000000?logo=vercel&logoColor=white)](https://pizzaria-olivetto.vercel.app/)

**Live demo: <https://pizzaria-olivetto.vercel.app/>**

The interface is in Brazilian Portuguese, because the fictional restaurant is in Rio de Janeiro. The code, comments and documentation are in English.

## Table of contents

- [Screenshots](#screenshots)
- [Features](#features)
- [Tech stack](#tech-stack)
- [Architecture](#architecture)
- [Project structure](#project-structure)
- [Getting started](#getting-started)
- [Configuration](#configuration)
- [Business rules](#business-rules)
- [Testing](#testing)
- [CI/CD and deployment](#cicd-and-deployment)
- [Quality notes](#quality-notes)
- [Known limitations](#known-limitations)
- [License](#license)
- [Author](#author)

## Screenshots

The interface is in Brazilian Portuguese. The reservation screens use fictional data, and no request was sent while capturing them.

| Home | Photo gallery |
| --- | --- |
| ![Home page with the hero section](docs/screenshots/home-desktop.jpg) | ![Gallery lightbox showing a pasta dish](docs/screenshots/gallery-lightbox.jpg) |

| Reservation form | Reservation confirmation |
| --- | --- |
| ![Reservation form filled in with fictional data](docs/screenshots/reservation-form.jpg) | ![Confirmation card summarizing the reservation](docs/screenshots/reservation-confirmation.jpg) |

| Home on a phone | Reservation form on a phone |
| --- | --- |
| ![Home page on a 390 px wide screen](docs/screenshots/home-mobile.jpg) | ![Reservation form on a 390 px wide screen](docs/screenshots/reservation-mobile.jpg) |

## Features

- **Home page** with hero, welcome text, menu and drinks sections, opening hours with an embedded map, and an accessible FAQ accordion.
- **Photo gallery** with a lightbox: keyboard navigation, focus trapping, Escape to close, and labelled controls.
- **Reservation form** with inline validation, a hidden honeypot field against spam, and a confirmation card that summarizes the booking after a successful submission.
- **Opening hours as a single source of truth**: the hours shown on the page and the hours enforced by the form come from the same module.
- **Contact page** with e-mail, phone, address and Google Maps.
- **SEO**: per-page metadata with canonical URLs and Open Graph tags, `sitemap.xml`, `robots.txt` and `Restaurant` structured data (JSON-LD).
- **Responsive layout** checked from 320 px phones to desktop, with touch-friendly controls and a Portuguese 404 page.
- **Menu and drinks list** served as PDFs from `public/`.

## Tech stack

| Area | Technology |
| --- | --- |
| Framework | Next.js 16 (App Router, static prerendering, Turbopack) |
| UI | React 19, Tailwind CSS 4, React Icons |
| Fonts and images | `next/font` (self-hosted Google fonts), `next/image` |
| Forms | Formspree (`@formspree/react`) |
| Tests | Vitest, Testing Library, jsdom |
| Linting | ESLint 9 with `eslint-config-next` |
| CI | GitHub Actions, Dependabot |
| Hosting | Vercel |

## Architecture

The site is fully static. There is no custom backend and no database: reservation requests are sent from the browser to Formspree, which e-mails them to the restaurant.

```mermaid
flowchart LR
  U[Browser] -->|HTTPS| V[Vercel: static Next.js site]
  V --> A[public/: images and PDFs]
  U -->|POST reservation| F[Formspree]
  F -->|e-mail| R[Restaurant]
  U -->|iframe| G[Google Maps]
```

This keeps hosting free and the attack surface small, which fits a small restaurant. A database and an admin panel would only make sense together with real reservation management (table conflicts, confirmations), and are intentionally out of scope.

## Project structure

```text
src/
  app/                     Routes (App Router)
    page.js                Home
    gallery/page.js        Photo gallery
    reservations/page.js   Reservation form
    contact/page.js        Contact
    not-found.js           404 page
    layout.js              Root layout, fonts, default metadata
    sitemap.js, robots.js  SEO files
  components/              UI components and their tests
  lib/
    hours.js               Opening hours and time validation (single source of truth)
    reservation.js         Reservation form validation
    seo.js                 Page metadata and JSON-LD helpers
    site.js                Site-wide constants
public/                    Images and the menu and drinks PDFs
.github/                   CI workflow, Dependabot config, pull request template
```

Pages are server components that only export their metadata. Interactive parts (reservation form, gallery lightbox, FAQ, mobile menu) are small client components.

## Getting started

### Prerequisites

- Node.js 22.12 or newer (required by the test runner; the CI uses Node 22)
- npm

### Install and run

```bash
git clone https://github.com/pitercoding/pizzaria-olivetto.git
cd pizzaria-olivetto
npm ci
npm run dev
```

Open <http://localhost:3000>.

### Scripts

| Command | What it does |
| --- | --- |
| `npm run dev` | Starts the development server |
| `npm run build` | Creates the production build |
| `npm start` | Serves the production build |
| `npm run lint` | Runs ESLint |
| `npm test` | Runs the test suite once |
| `npm run test:watch` | Runs the tests in watch mode |

## Configuration

There are no secrets in this project. The only environment variable is optional:

| Variable | Default | Purpose |
| --- | --- | --- |
| `NEXT_PUBLIC_SITE_URL` | `https://pizzaria-olivetto.vercel.app` | Public URL used for canonical links, Open Graph tags, the sitemap and structured data. Set it when using a custom domain. |

The Formspree form ID is defined in `src/components/ReservationForm.js`. Form IDs are public by design, since they are visible in any form that posts to Formspree. To use your own form, create one at [formspree.io](https://formspree.io/) and replace the ID.

## Business rules

**Opening hours** (defined in `src/lib/hours.js`):

| Day | Hours |
| --- | --- |
| Monday | Closed |
| Tuesday to Thursday | 17:00 - 23:00 |
| Friday and Saturday | 17:00 - 00:00 |
| Sunday | 12:00 - 23:00 |

The kitchen closes at 22:00.

**Reservations**:

- 1 to 10 guests.
- The date must be between today and two months ahead, in the visitor's local time.
- The time must fall inside the opening hours of the chosen day, and Mondays are rejected. Changing the date revalidates the time.
- Name accepts letters only, phone must match `(XX) XXXXX-XXXX`, and any valid e-mail domain is accepted.
- A reservation is only confirmed when the restaurant replies by e-mail. The success card says so.

Date handling avoids two common time zone bugs: `toISOString()` converts to UTC and can return tomorrow in the evening, and `new Date("YYYY-MM-DD")` is parsed as UTC and can return the previous day in Brazil. The tests run in the `America/Sao_Paulo` time zone for this reason.

## Testing

```bash
npm test
```

The suite has 68 tests covering:

- Opening hours, time validation and date formatting, including regression tests for the time zone bugs above.
- Reservation validation rules.
- The reservation form: inline errors, focus handling, honeypot, revalidation when the date changes, the confirmation card, "make another reservation", and the error state (Formspree is mocked, so no request is sent).
- The FAQ accordion, the gallery lightbox, the header menu and the 404 page.
- SEO helpers, including safe JSON-LD serialization.

Responsive behavior was checked manually in the browser at 320, 360, 375, 390, 414, 768, 1024 and 1440 px.

## CI/CD and deployment

- **GitHub Actions** (`.github/workflows/ci.yml`) runs `npm ci`, lint, tests and the production build on every pull request and on pushes to `main`.
- The `main` branch is protected by a ruleset that requires the "Lint, test and build" check to pass before merging.
- **Dependabot** opens weekly update pull requests for npm packages (minor and patch updates grouped into one) and for GitHub Actions.
- **Vercel** builds and deploys `main` automatically, and builds every pull request as a preview.
- Commits follow [Conventional Commits](https://www.conventionalcommits.org/), and pull requests use the template in `.github/pull_request_template.md`.

## Quality notes

- **Accessibility**: real buttons with `aria-expanded` for the FAQ and the mobile menu, a labelled dialog with focus handling for the lightbox, inline errors linked with `aria-describedby`, and a confirmation card that receives focus.
- **Performance**: optimized images, fonts loaded through `next/font` instead of a render-blocking CSS import, and only the first screen of each page preloaded.
- **Security headers**: `X-Content-Type-Options`, `Referrer-Policy`, `X-Frame-Options` and `Permissions-Policy`. A Content-Security-Policy is intentionally not set, because a strict one can break the Google Maps embed and the Formspree request.
- **Dependencies**: `npm audit` reports no known vulnerabilities at the time of writing.

## Known limitations

- Reservations are handled by e-mail through Formspree, so there is no real-time availability or table management.
- The menu and drinks PDFs are large (about 6.7 MB and 1.7 MB) and are served as they are.
- The phone number and the Instagram and TikTok links are placeholders, because the restaurant is fictional.
- There are no end-to-end browser tests; the interface is covered by component tests and manual checks.

## License

Released under the [MIT License](LICENSE). The license applies to the source code of this repository.

## Author

**Piter Gomes**, Computer Science student and full-stack developer.

[LinkedIn](https://www.linkedin.com/in/piter-gomes-4a39281a1/) | [GitHub](https://github.com/pitercoding) | [Portfolio](https://portfolio-pitergomes.vercel.app/)
