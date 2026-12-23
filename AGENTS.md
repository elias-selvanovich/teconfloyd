# AGENTS.md — Operational Manual (`teconfloyd`)

This document is the authoritative operational guide for AI agents working on this repository. Follow it strictly on every task.

---

## 1. Project Overview & Tech Stack

**Té Con Floyd** (`teconfloyd`) is the official web application for the Buenos Aires–based Pink Floyd tribute band. It provides:
- `/` (`Landing`): Full-screen minimalist landing page with neon prism centerpiece, modal overlays (`BANDA`, `MEDIA`, `NOVEDADES` fed by Substack RSS, `FECHAS`, `CONTACTO`, `PRENSA`), Substack newsletter embed, and a floating ambient YouTube `MusicPlayer`.
- `/show` (`ShowPage`): Live-show companion page with social links and a collapsible Mercado Pago donation flow.
- `/gracias` (`SuccessPage`): Post-payment thank-you page linked from Mercado Pago `back_urls.success`.

All user-facing copy is in Argentine Spanish (*voseo*, e.g., *Suscribite*, *Vení*, *Podés*).

### Exact Tech Stack
- **Frontend:** React `19.2.0`, React DOM `19.2.0`, React Router DOM `7.15.1` (`BrowserRouter`), `react-player` `3.4.0`
- **Language:** TypeScript `~5.9.3` (strict mode, `verbatimModuleSyntax`, `erasableSyntaxOnly`)
- **Build Tool:** Vite `7.3.1` with `@vitejs/plugin-react-swc` `4.2.2`
- **Styling:** Tailwind CSS `4.2.0` via PostCSS (`@tailwindcss/postcss` `4.2.0`, `autoprefixer` `10.4.24`), loading `tailwind.config.js` via `@config` in `src/index.css`
- **Serverless API (`api/`):** Vercel Functions on Node (`@types/node` `24.10.1`), `mercadopago` `2.12.1` (ARS Checkout Pro preferences), and native `fetch` RSS parsing for `https://teconfloyd.substack.com/feed`
- **Linting:** ESLint `9.39.1` (flat config in `eslint.config.js`) with `typescript-eslint` `8.48.0`, `eslint-plugin-react-hooks` `7.0.1`, and `eslint-plugin-react-refresh` `0.4.24`
- **Package Manager:** `npm` (`package-lock.json`)
- **Tests:** None configured yet

### Deployment (Vercel)
- Hosted on **Vercel** with explicit SPA rewrites in `vercel.json` (`/show` and `/gracias` → `/index.html`).
- **Merging to `main` triggers automatic production deploys on Vercel.**
- **Every Pull Request automatically generates a Vercel Preview URL** for live functional and visual review.

---

## 2. Repository Structure & Conventions

```text
.
├── api/                         # Vercel Serverless Functions (kebab-case.ts)
│   ├── create-preference.ts     # POST /api/create-preference (Mercado Pago ARS preference)
│   └── substack-feed.ts         # GET /api/substack-feed (Substack RSS parser, 1h edge cache)
├── public/images/               # Static WebP assets served at /images/* (kebab-case.webp)
├── specs/                       # Task specifications driving the AI Software Factory workflow
├── src/
│   ├── assets/                  # Static files (gacetilla.pdf, rider.pdf, react.svg)
│   ├── components/              # Reusable UI components (PascalCase.tsx, e.g. MusicPlayer.tsx)
│   ├── pages/                   # Route-level views (PascalCase.tsx: Landing, ShowPage, SuccessPage)
│   ├── App.tsx                  # BrowserRouter & Routes definition
│   ├── index.css                # Tailwind v4 entry, dark body base, custom .animate-float
│   └── main.tsx                 # React StrictMode mount
├── eslint.config.js             # ESLint v9 flat config (targets **/*.{ts,tsx}, ignores dist/)
├── postcss.config.js            # @tailwindcss/postcss + autoprefixer
├── tailwind.config.js           # Custom theme tokens (colors, neon drop-shadow, animations)
├── tsconfig.json                # Solution refs -> tsconfig.app.json (src/) & tsconfig.node.json (vite.config.ts)
├── vercel.json                  # Protected: SPA route rewrites
└── vite.config.ts               # Vite + React SWC plugin
```

### Code & Naming Conventions
- **Pages & Components:** `PascalCase.tsx` with `export default function ComponentName()`. Keep route components in `src/pages/` and shared UI in `src/components/`.
- **API Handlers:** `kebab-case.ts` in `api/` exporting a default async `handler(req, res)` with CORS headers and HTTP method checks. Note that `tsconfig.app.json` only includes `src/`, so `tsc -b` does not type-check `api/`.
- **TypeScript Rules (`tsconfig.app.json`):** `strict`, `noUnusedLocals`, `noUnusedParameters`, `verbatimModuleSyntax` (always use `import type` for type-only imports), and `erasableSyntaxOnly` (avoid TS `enum` and constructor parameter properties).
- **Icons & Media:** Use inline `<svg>` elements (no icon library is installed) and `.webp` images in `public/images/`.

### Styling & Visual Aesthetic
- **Tailwind Setup:** `src/index.css` imports Tailwind v4 (`@import "tailwindcss";`) and loads `tailwind.config.js` via `@config "../tailwind.config.js";`. Avoid editing `src/App.css` (unused template file).
- **Palette & Surfaces:** Pure black canvas (`bg-black`, `#000`), deep charcoal/zinc panels (`bg-zinc-950/80`, `bg-zinc-900/30`, `border-zinc-800`), glassmorphic overlays (`bg-black/60 backdrop-blur-md`), crisp `rounded-sm` containers (pills/buttons use `rounded-full`).
- **Neon Accent:** Signature magenta `floyd-pink` (`#ff00ff`) and `floyd-dark` (`#050505`), layered glow `drop-shadow-neon`, and translucent pink shadows (e.g., `shadow-[0_0_15px_#ff00ff]`, `shadow-[0_0_30px_rgba(255,0,255,0.15)]`).
- **Typography:** `font-sans` (`Inter`, sans-serif), predominantly `font-light` with wide uppercase tracking (`tracking-[0.2em]` / `tracking-[0.3em] uppercase`) for headings/labels, and `font-mono` for dates and social handles.
- **Motion & Hover:** Custom animations `animate-pulse-slow`, `animate-flicker` (`tailwind.config.js`), and `animate-float` (`src/index.css`). Media thumbnails/embeds default to muted `grayscale opacity-70` and transition (`duration-500`/`duration-700`) to full color with pink border/glow highlights on hover.

---

## 3. AI Software Factory Workflow (Mandatory)

Follow this 4-step pipeline for all tasks driven by specifications in `specs/`:

### Step 1 — Plan
1. Read the target spec file in `specs/` and all relevant source files.
2. Present a concise plan detailing:
   - Files to create or modify
   - Technical approach (state, routing, API contracts, styling)
   - Risks, edge cases, and any ambiguities in the spec (e.g., if a new client route would require updating protected `vercel.json`)
3. **Wait for human approval** before editing any code, unless the prompt explicitly instructs autonomous execution.

### Step 2 — Implement
1. Sync `main` and create a dedicated feature/fix branch:
   ```bash
   git checkout main && git pull origin main
   git checkout -b feat/<short-name>   # or fix/<short-name>
   ```
2. **Never commit or push directly to `main`.**
3. Keep changes strictly scoped to the spec—no opportunistic refactors, formatting churn, or unrelated cleanup.

### Step 3 — Local Validation
Run all local checks available in this repository before committing/opening a PR. Diagnose and fix any failures:

```bash
# 1. TypeScript type-check (covers src/ and vite.config.ts)
npx tsc -b --noEmit

# 2. Production build (runs tsc -b && vite build)
npm run build

# 3. ESLint on modified/created files (must report 0 errors and 0 warnings)
npx eslint <path/to/modified-files>

# 4. Full repository lint check (verify zero new issues introduced)
npm run lint
```

> **Note:** `npm run lint` currently reports pre-existing lint errors in untouched legacy files (`api/*.ts`, `MusicPlayer.tsx`, `Landing.tsx`, `ShowPage.tsx`). Do **not** refactor unrelated files to clear legacy errors unless in spec scope, but every file you create or modify must pass `npx eslint` cleanly. No unit/E2E test runner is currently configured.

### Step 4 — Automated PR
1. Stage and commit changes using **Conventional Commits** (`feat:`, `fix:`, `chore:`, `style:`, with optional scope such as `feat(showpage): ...`).
2. Push the branch to origin:
   ```bash
   git push -u origin <branch-name>
   ```
3. Open a Pull Request targeting `main` via `gh pr create --base main`.
4. The PR description **must** include:
   - **Summary:** Concise overview of changes referencing the spec file (e.g., `Implements specs/<name>.md`).
   - **Local Validation Results:** Exact commands run and pass/fail status (`tsc -b --noEmit`, `npm run build`, `eslint`).
   - **Vercel Preview Visual Review Notes:** Specific routes, viewports (mobile + desktop), interactive states, and dark/neon aesthetic details for the human reviewer to verify on the generated Vercel Preview URL.

---

## 4. Guardrails & Restrictions

- **TypeScript Discipline:** Avoid `any`. Explicitly type component props, state, event handlers, API payloads, and error handling (`unknown` + type narrowing).
- **Dependencies:** Do **not** install new npm packages or modify `package.json` / `package-lock.json` unless explicitly required by the spec.
- **Protected Files:** Never modify `.env*`, deployment configs (`vercel.json`), or CI/CD workflows (`.github/workflows/*`) without explicit human instruction.
- **Human-in-the-Loop Gate:** **NEVER run `gh pr merge`** or merge branches into `main` by any other command. Merging to `main` (and triggering Vercel production deployment) is strictly a human responsibility after code and Vercel Preview review.
