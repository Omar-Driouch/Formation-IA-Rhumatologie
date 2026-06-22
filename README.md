# Formation IA Rhumatologie — React + Vite + TypeScript + Tailwind

> **Rhumatologue augmenté par l'IA générative** — 17 cas d'usage concrets, sécurisés et directement applicables, répartis sur 4 semaines (1 rendez-vous hebdomadaire de 2 h, le jeudi soir).

Standalone SPA portée du mini-site statique HTML/CSS d'origine vers une application React moderne, autonome, déployable sur n'importe quel hébergeur statique.

---

## ⚙️ Stack

| Layer | Choice |
| --- | --- |
| Build tool | **Vite 5** |
| Library | **React 18** (function components + hooks only) |
| Language | **TypeScript** (strict mode) |
| Routing | **react-router-dom v6** (`createBrowserRouter`) |
| Styling | **TailwindCSS 3** with custom theme tokens |
| Icons | **lucide-react** |
| Animations | **Framer Motion** (subtle fade + translate-y) |
| i18n | **i18next + react-i18next** (FR default, EN togglable) |
| Path alias | `@/* → src/*` |
| Lint / format | ESLint + Prettier |

---

## 🚀 Run locally

```bash
cd formation-rhumato-app
npm install
npm run dev        # → http://localhost:5173
```

### Build for production

```bash
npm run build      # outputs static dist/
npm run preview    # serve dist/ locally
```

The resulting `dist/` folder is **fully static** and can be deployed as-is to:
- **Vercel** — `vercel --prod`
- **Netlify** — drag-and-drop `dist/` or `netlify deploy --prod --dir=dist`
- **GitHub Pages** — publish `dist/` (add a `404.html` copy of `index.html` for SPA fallback)
- Any CDN / static host (Cloudflare Pages, S3 + CloudFront, Firebase Hosting…)

> ⚠ Because this is a SPA with client-side routing, your static host must serve `index.html` as a fallback for unknown routes. On Netlify, that's a `_redirects` file with `/* /index.html 200`. On Vercel, it's automatic.

---

## 🗺 Routes (19 total)

| Route | Page |
| --- | --- |
| `/` | Landing — programme, objectifs, règles, 17 cas répartis sur 4 semaines |
| `/agenda` | Agenda détaillé des 4 semaines |
| `/cas/:slug` | Page de cas (17 slugs, voir `src/data/cases-*.ts`) |
| `*` | 404 |

The 17 case slugs are the canonical identifiers, kept identical to the original static site:

```
cas-01-usages-surs
cas-02-prompt-expert
cas-03-compte-rendu
cas-04-lettre-medecin-traitant
cas-05-fiche-patient-jak
cas-06-schema-pedagogique
cas-07-script-video
cas-08-resumer-article
cas-09-comparer-recommandations
cas-10-ocr-scanne
cas-11-analyser-graphique
cas-12-image-non-diagnostique
cas-13-file-active
cas-14-mini-dashboard
cas-15-assistant-redaction
cas-16-assistant-protocoles
cas-17-charte-usage
```

---

## 📁 Folder structure

```
formation-rhumato-app/
├── index.html
├── package.json
├── vite.config.ts
├── tailwind.config.ts
├── tsconfig.json
├── tsconfig.node.json
├── postcss.config.js
├── .eslintrc.cjs
├── .prettierrc.json
├── .gitignore
├── README.md
├── public/
│   ├── favicon.svg
│   └── cas/<slug>/<file>       ← downloadable assets per case
└── src/
    ├── main.tsx                ← entry point
    ├── router.tsx              ← createBrowserRouter
    ├── i18n.ts                 ← FR (default) + EN
    ├── index.css               ← Tailwind layers + global tokens
    ├── layouts/
    │   └── RootLayout.tsx      ← Header + <Outlet /> + Footer
    ├── components/             ← reusable typed UI primitives
    │   ├── SiteHeader.tsx
    │   ├── SiteFooter.tsx
    │   ├── Hero.tsx
    │   ├── Panel.tsx
    │   ├── SectionTitle.tsx
    │   ├── Chip.tsx
    │   ├── WeekHeader.tsx
    │   ├── CaseCard.tsx
    │   ├── Callout.tsx
    │   ├── FileLink.tsx
    │   ├── RuleCard.tsx
    │   ├── AgendaTable.tsx
    │   ├── PromptBlock.tsx
    │   └── ExpectedOutput.tsx
    ├── pages/
    │   ├── LandingPage.tsx
    │   ├── AgendaPage.tsx
    │   ├── CaseDetailPage.tsx
    │   └── NotFoundPage.tsx
    └── data/
        ├── types.ts            ← TypeScript types
        ├── meta.ts             ← program meta, rules, objectives, weeks, kit
        ├── agenda.ts           ← AGENDA[1..4]
        ├── cases-1-8.ts        ← cas 01..08 (CaseStudy[])
        ├── cases-9-17.ts       ← cas 09..17 (CaseStudy[])
        └── program.ts          ← barrel + helpers (getCaseBySlug, getAdjacentCases, …)
```

---

## ➕ Add a new case

1. Open `src/data/cases-9-17.ts` (or the relevant file) and append a new `CaseStudy` object to the array. All fields are required by the `CaseStudy` type (see `src/data/types.ts`).
2. Add the new slug to the corresponding week in `src/data/meta.ts` → `WEEKS[].caseSlugs`.
3. Add an `AgendaSlot` entry in `src/data/agenda.ts` → `AGENDA[<weekNumber>]`.
4. Drop the downloadable files in `public/cas/<new-slug>/` so the `<FileLink>` `href` resolves.
5. (Optional) Update `PEDAGOGICAL_KIT` and `PROGRAM_META.caseCount` in `src/data/meta.ts`.

The case page (`/cas/:slug`) is fully data-driven — no new component required.

---

## 🌐 Internationalization

- Default language is **French** (all source copy is French).
- The header includes a language toggle (FR / EN).
- The English bundle currently translates UI chrome (header, navigation, page titles, button labels). Case bodies remain in French — translating the medical copy must be done by a clinician.
- All translation strings live in `src/i18n.ts`. To add a third locale, extend the `resources` object.

---

## 🎨 Design tokens (Tailwind theme)

Exact mapping of the original CSS variables:

| Original var | Tailwind token |
| --- | --- |
| `--bg` | `bg-bg` (#f4f7f9) |
| `--card` | `bg-card` (#ffffff) |
| `--ink` | `text-ink` (#1b2733) |
| `--muted` | `text-muted` (#5b6b7a) |
| `--line` | `border-line` (#e2e9ef) |
| `--blue` | `brand-blue` (#0b6ba8) |
| `--blue-dark` | `brand-blue-dark` (#075280) |
| `--blue-soft` | `brand-blue-soft` (#e8f1f8) |
| `--teal` | `brand-teal` (#1a9e8f) |
| `--teal-soft` | `brand-teal-soft` (#e6f5f2) |
| `--green` | `brand-green` (#2e9e5b) |
| `--green-soft` | `brand-green-soft` (#e7f6ec) |
| `--amber` | `brand-amber` (#c9851b) |
| `--amber-soft` | `brand-amber-soft` (#fbf2e0) |
| `--radius` | `rounded-card` (14px) |
| `--shadow` | `shadow-card` |
| Hero gradient | `bg-hero` |

---

## ♿ Accessibility

- Semantic landmarks (`<header>`, `<main>`, `<nav>`, `<footer>`).
- Visible focus rings (`:focus-visible` ring).
- ARIA-labels on icon-only buttons (e.g. language switch).
- Breadcrumb navigation on case pages.
- The Prompt block "Copier" button announces success via the live region.
- Accordion (`<ExpectedOutput>`) uses `aria-expanded` + `aria-controls`.
- All tables include `<caption class="sr-only">` and proper `<th scope>` headers.

---

## 🔁 Migration notes (vs. the static original)

| Original | Rebuild |
| --- | --- |
| Floating bottom-left nav (`a.nav-fixed`) | Replaced by a **sticky top `<SiteHeader>`** with breadcrumb-style buttons. Same accessibility, but works better on mobile + matches modern SPA patterns. |
| 17 hand-written `index.html` per case | One `<CaseDetailPage>` driven by the typed `CASES[]` array. Adding/editing a case is a 1-line data change. |
| Inline `<style>` blocks | Tailwind theme + small `@layer components` utilities in `src/index.css`. Visual parity preserved. |
| `<details>` for expected output | Replaced with the accessible `<ExpectedOutput>` accordion (button + `aria-expanded`). |
| Direct anchor links to `.csv` / `.txt` files | Same, served from `public/cas/<slug>/<file>`, plus the `<FileLink>` component for consistent UI. |
| No SPA navigation | React Router with `ScrollRestoration` + animated transitions via Framer Motion. |
| French-only | i18n scaffolded with a togglable EN locale (UI chrome translated). |

The downloadable assets are copied verbatim from the original folders.

---

## 🧪 Quality bar

- ✅ `npm install && npm run dev` works out of the box.
- ✅ `npm run build` produces a static `dist/` deployable to any CDN.
- ✅ Fully responsive: 320 / 768 / 1024 / 1440 px.
- ✅ Strict TypeScript, no `any`.
- ✅ Keyboard-navigable; visible focus rings.
- ✅ Prev/Next case navigation wraps correctly (cas 01 ↔ cas 17).
- ✅ All 17 case downloads work (assets served from `/cas/<slug>/<file>`).

---

## 📝 License

Internal pedagogical material — programme **IA-RHUMATO**.

> ⚠️ **L'IA ne remplace pas le rhumatologue.** Elle augmente sa capacité à documenter, synthétiser, expliquer, analyser et organiser. La valeur médicale reste dans le jugement clinique, l'expérience, la relation patient et la validation humaine.
