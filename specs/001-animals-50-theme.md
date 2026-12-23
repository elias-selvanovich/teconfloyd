# Spec: Animals 50th Anniversary Theme Refresh — V1

## Objective

Refresh the **Té Con Floyd** web application's visual accent palette from neon magenta (`#ff00ff`) to **Industrial Brick Red** (`#D1493F`, with cohesive derived glow and hover shades) to mark the band's upcoming 2027 shows celebrating the 50th anniversary of Pink Floyd's *Animals*, and update the home page footer copy accordingly.

To ensure the band can effortlessly revert to the classic neon magenta palette once the *Animals* 50th Anniversary era concludes, all accent colors, SVG strokes, borders, glows, and hover/active indicators must be refactored behind centralized CSS custom properties controlled by a **1-line developer theme switch in code** (`animals` ↔ `classic`), with zero hardcoded accent colors left in component files.

### Users
- **Site Visitors:** Fans browsing `/` (landing & modals), `/show`, and `/gracias` on desktop and mobile.
- **Band / Maintainer:** Developer updating or reverting seasonal era themes in code without hunting through ~85 scattered class and hex occurrences.

### Functional Requirements
1. **1-Line Reversible Theme Architecture (Colors & Glows Only):**
   - Define two named CSS variable theme presets in `src/index.css`: `classic` (original `#ff00ff` neon magenta) and `animals` (`#D1493F` Industrial Brick Red).
   - Expose a single 1-line developer switch on the root HTML element in `index.html`: `<html lang="en" data-theme="animals">`. Changing `"animals"` to `"classic"` restores every accent color, SVG stroke, border, hover tint, and glow across the entire app to the original neon magenta aesthetic.
   - The theme switch controls **only** color and glow tokens—it does **not** swap footer copy or other text content.
2. **Color & Glow System (`#D1493F`):**
   - Replace the `floyd-pink` Tailwind token with semantic, CSS-variable-backed accent tokens (`floyd-accent`, `floyd-accent-hover`, `floyd-accent-dark`) and a CSS-variable-backed `drop-shadow-neon` utility.
   - Replace every `floyd-pink` utility usage and every hardcoded `#ff00ff` / `rgba(255,0,255,...)` SVG stroke, `shadow-[...]`, `drop-shadow-[...]`, and radial gradient across:
     - `src/pages/Landing.tsx` (home hero triangle & glow, nav hover/underline, `FECHAS` ping notification dot, modal shell & close button, and all 6 modal views: `BANDA`, `MEDIA`, `NOVEDADES`, `FECHAS`, `CONTACTO`, `PRENSA`)
     - `src/components/MusicPlayer.tsx` (`AMBIENTAR SITIO` tooltip, play/pause circular button & pulse/ping rings, expanded song capsule, equalizer bars, and `Now Playing` title)
     - `src/pages/ShowPage.tsx` (selection, top ambient radial glow, prism triangle, `h1` glow, social pills, disabled local newsletter form behind `showNewsletter = false`, and Mercado Pago donation card/spinner/amount buttons)
     - `src/pages/SuccessPage.tsx` (selection, ambient radial glow, prism triangle, and `Volver` / `Ver Web` action links)
   - Keep pure black backgrounds (`#000`, `bg-black`), zinc dark panels, white/gray typography, and semantic status colors (`Entrada Libre & Gratuita` emerald badge in `Landing.tsx`, `paymentStatus === 'failure'` red banner in `ShowPage.tsx`) completely unchanged.
3. **Substack Newsletter Embed Constraint:**
   - The home newsletter widget in `src/pages/Landing.tsx` is a cross-origin `<iframe src="https://teconfloyd.substack.com/embed">`. Local CSS cannot style its internal input border or `Suscribirse` button.
   - Leave the `<iframe>` markup and styling **untouched** in code (no CSS `filter` hacks). Document updating the Substack publication accent color to `#D1493F` as a manual launch checklist step (see [Manual Operational Steps](#manual-operational-steps)).
4. **Home Page Footer Copy Update:**
   - Update `<footer>` in `src/pages/Landing.tsx` from `Te Con  Floyd • Tributo a Pink Floyd • 2026` to `Te Con Floyd • Preparando Animals 50 Aniversario • 2027` (rendered uppercase via the existing `uppercase` utility as `TE CON FLOYD • PREPARANDO ANIMALS 50 ANIVERSARIO • 2027`, fixing the double space between `Con` and `Floyd`).
   - Preserve the existing subtle styling (`absolute bottom-8 text-white/20 text-xs tracking-widest uppercase`) and add `text-center px-4` only if needed so the slightly longer string wraps cleanly on narrow mobile viewports without horizontal overflow.

---

## Tech Stack

- **Frontend:** React `19.2.0`, React DOM `19.2.0`, React Router DOM `7.15.1` (`BrowserRouter`), `react-player` `3.4.0`
- **Language:** TypeScript `~5.9.3` (`strict`, `noUnusedLocals`, `noUnusedParameters`, `verbatimModuleSyntax`, `erasableSyntaxOnly`)
- **Build Tool:** Vite `7.3.1` with `@vitejs/plugin-react-swc` `4.2.2`
- **Styling:** Tailwind CSS `4.2.0` (`@tailwindcss/postcss` `4.2.0`, `autoprefixer` `10.4.24`) loading `tailwind.config.js` via `@config "../tailwind.config.js"` in `src/index.css`
- **Linting:** ESLint `9.39.1` (flat config in `eslint.config.js`) with `typescript-eslint` `8.48.0`, `eslint-plugin-react-hooks` `7.0.1`, `eslint-plugin-react-refresh` `0.4.24`
- **Deployment:** Vercel (automatic Preview URLs per PR, production deploy on merge to `main`)

---

## Commands

```bash
# Development server
npm run dev

# TypeScript type-check (src/ and vite.config.ts)
npx tsc -b --noEmit

# Production build (runs tsc -b && vite build)
npm run build

# Preview production build locally
npm run preview

# Lint modified/created files (must report 0 errors and 0 warnings)
npx eslint tailwind.config.js src/pages/Landing.tsx src/pages/ShowPage.tsx src/pages/SuccessPage.tsx src/components/MusicPlayer.tsx

# Full repository lint check (verify zero new errors beyond pre-existing legacy issues)
npm run lint

# Audit command: verify zero residual magenta tokens or hardcoded hex/rgba values in src/ and tailwind.config.js
grep -rn -i -E "floyd-pink|ff00ff|255,\s*0,\s*255" tailwind.config.js src/
```

---

## Project Structure

```text
.
├── index.html                        # [MODIFY] Add 1-line developer switch: data-theme="animals" on <html>
├── tailwind.config.js                # [MODIFY] Replace floyd-pink & hardcoded neon dropShadow with CSS-var semantic tokens
├── src/
│   ├── index.css                     # [MODIFY] Define [data-theme="classic"] & [data-theme="animals"] CSS variables
│   ├── components/
│   │   └── MusicPlayer.tsx           # [MODIFY] Migrate floyd-pink & hardcoded rgba/hex shadows to semantic accent tokens
│   └── pages/
│       ├── Landing.tsx               # [MODIFY] Migrate all accent/glow/SVG stroke usages; update footer copy; keep Substack iframe untouched
│       ├── ShowPage.tsx              # [MODIFY] Migrate all accent/glow/SVG stroke usages (including hidden newsletter form); keep error red alert unchanged
│       └── SuccessPage.tsx           # [MODIFY] Migrate all accent/glow/SVG stroke usages
├── api/                              # [UNTOUCHED] Serverless functions (create-preference.ts, substack-feed.ts)
├── public/images/                    # [UNTOUCHED] Static WebP band & show photography
├── specs/
│   └── 001-animals-50-theme.md       # [THIS FILE] Technical specification
├── package.json                      # [UNTOUCHED] No new dependencies
└── vercel.json                       # [PROTECTED / UNTOUCHED] SPA rewrites
```

---

## Design Tokens & Code Style

### Theme Presets (`src/index.css`)

Define RGB triplets so Tailwind alpha modifiers (`/10`, `/20`, `/30`, `/40`, `/50`) and arbitrary shadows/glows share a single source of truth. Both presets maintain WCAG AA contrast on dark surfaces (`#D1493F` on `#000000` is `4.74:1`; `#000000` text on `#D1493F` solid buttons is `4.74:1`, matching the existing `text-black` button pattern).

```css
@import "tailwindcss";
@config "../tailwind.config.js";

/* Classic Pink Floyd Neon Preset (default fallback & revert target) */
:root,
[data-theme="classic"] {
  --color-accent-rgb: 255 0 255;       /* #ff00ff */
  --color-accent-hover-rgb: 255 77 255; /* #ff4dff */
  --color-accent-dark-rgb: 204 0 204;   /* #cc00cc */
  --color-accent: rgb(var(--color-accent-rgb));
  --glow-neon-1: 1;
  --glow-neon-2: 1;
  --glow-neon-3: 1;
}

/* Animals 50th Anniversary Industrial Brick Red Preset */
[data-theme="animals"] {
  --color-accent-rgb: 209 73 63;       /* #D1493F */
  --color-accent-hover-rgb: 224 93 83;  /* #E05D53 — brighter hover accent */
  --color-accent-dark-rgb: 168 54 46;   /* #A8362E — deeper industrial shade */
  --color-accent: rgb(var(--color-accent-rgb));
  /* Softer, warmer industrial ember falloff vs. saturated neon */
  --glow-neon-1: 0.9;
  --glow-neon-2: 0.5;
  --glow-neon-3: 0.25;
}
```

### 1-Line Theme Switch (`index.html`)

```html
<!-- Theme switch: "animals" (Industrial Brick Red) | "classic" (Neon Pink) -->
<html lang="en" data-theme="animals">
```

### Tailwind Token Mapping (`tailwind.config.js`)

```js
colors: {
  'floyd-accent': 'rgb(var(--color-accent-rgb) / <alpha-value>)',
  'floyd-accent-hover': 'rgb(var(--color-accent-hover-rgb) / <alpha-value>)',
  'floyd-accent-dark': 'rgb(var(--color-accent-dark-rgb) / <alpha-value>)',
  'floyd-dark': '#050505',
},
dropShadow: {
  'neon': [
    '0 0 5px rgb(var(--color-accent-rgb) / var(--glow-neon-1))',
    '0 0 20px rgb(var(--color-accent-rgb) / var(--glow-neon-2))',
    '0 0 40px rgb(var(--color-accent-rgb) / var(--glow-neon-3))',
  ],
},
```

> **Tailwind CSS v4 Implementation Note:** Verify during `npm run build` that the compiled CSS emits valid alpha-modified rules for `bg-floyd-accent/10`, `border-floyd-accent/40`, `from-floyd-accent/10`, and `drop-shadow-neon` through `@config "../tailwind.config.js"`. If Tailwind v4's `@config` compatibility layer wraps `rgb(var(...) / <alpha-value>)` unexpectedly with `color-mix()`, register `--color-floyd-accent` via a `@theme inline` block in `src/index.css` referencing `var(--color-accent)` so Tailwind v4's native `color-mix(in oklab, ...)` handles opacity modifiers cleanly.

### Component Usage Conventions

- **SVG Prism Triangle Strokes (`Landing.tsx`, `ShowPage.tsx`, `SuccessPage.tsx`):**
  Replace hardcoded `stroke="#ff00ff"` with `stroke="var(--color-accent)"` (or `className="stroke-floyd-accent opacity-90"`):
  ```tsx
  <svg viewBox="0 0 100 87" className="w-48 h-48 md:w-64 md:h-64 drop-shadow-neon animate-pulse-slow hover:animate-none transition-all duration-500">
    <polygon points="50,2 98,85 2,85" fill="none" stroke="var(--color-accent)" strokeWidth="1.5" strokeLinejoin="round" className="opacity-90" />
  </svg>
  ```
- **Arbitrary Glows, Shadows & Radial Dot Patterns:**
  Replace every hardcoded `rgba(255,0,255,X)` and `#ff00ff` with CSS-variable `rgb(...)` syntax:
  ```tsx
  // Before:
  className="shadow-[0_0_15px_#ff00ff] group-hover:drop-shadow-[0_0_8px_rgba(255,0,255,0.8)]"
  // After:
  className="shadow-[0_0_15px_rgb(var(--color-accent-rgb)/0.85)] group-hover:drop-shadow-[0_0_8px_rgb(var(--color-accent-rgb)/0.8)]"

  // Before (NOVEDADES fallback card dot grid):
  className="bg-[radial-gradient(circle_at_center,_#ff00ff_1px,_transparent_1px)]"
  // After:
  className="bg-[radial-gradient(circle_at_center,_var(--color-accent)_1px,_transparent_1px)]"
  ```
- **Footer (`Landing.tsx`):**
  ```tsx
  <footer className="absolute bottom-8 px-4 text-center text-white/20 text-xs tracking-widest uppercase">
    Te Con Floyd • Preparando Animals 50 Aniversario • 2027
  </footer>
  ```
- **TypeScript & ESLint Discipline:** No `any`, preserve existing component structure, do not introduce unused variables/imports, and keep edits strictly scoped to theme tokens, color/glow classes, and the footer copy.

---

## Testing Strategy

No unit or E2E test runner is currently configured in this repository. Verification relies on static checks, compiled CSS inspection, and visual/interactive QA on the local preview server and Vercel Preview deployment:

1. **Static & Build Verification:**
   - `npx tsc -b --noEmit` exits `0`.
   - `npm run build` exits `0` and produces the `dist/` bundle cleanly.
   - `npx eslint` on every modified file exits `0` with 0 errors and 0 warnings (note: pre-existing lint errors in untouched lines of `Landing.tsx`, `ShowPage.tsx`, and `MusicPlayer.tsx` must be checked—do not introduce any new lint errors, and follow `AGENTS.md` guidance on avoiding unrelated legacy refactors unless required to pass cleanly on modified files).
   - Audit grep `grep -rn -i -E "floyd-pink|ff00ff|255,\s*0,\s*255" tailwind.config.js src/` returns **0 matches** (the only `#ff00ff` / `255 0 255` definition lives inside the `classic` preset in `src/index.css`).
2. **Compiled CSS Verification:**
   - Inspect the generated stylesheet in `dist/assets/*.css` to confirm `floyd-accent` opacity utilities (`/5`, `/10`, `/20`, `/30`, `/40`, `/50`), `drop-shadow-neon`, and `[data-theme="animals"]` / `[data-theme="classic"]` selectors are emitted properly.
3. **Interactive Visual & Reversibility QA (Desktop `1440×900` + Mobile `390×844` on Vercel Preview):**
   - **Home (`/`):** Center prism triangle stroke + softer brick-red glow, hover halo, nav item hover glow & underline, `FECHAS` pulsing notification dot, Substack iframe unchanged, footer reads `TE CON FLOYD • PREPARANDO ANIMALS 50 ANIVERSARIO • 2027` without clipping or horizontal scroll.
   - **MusicPlayer (`/`):** After 2.5s delay, `AMBIENTAR SITIO` tooltip shows brick-red border, `♪` note, shadow, and hover `✕`; circular play button shows idle ring, hover glow, active playing glow/ping, expanded capsule border, equalizer bars, and `Now Playing` title in `#D1493F`.
   - **Modals (`/`):** Open all 6 modals (`BANDA`, `MEDIA`, `NOVEDADES`, `FECHAS`, `CONTACTO`, `PRENSA`) and confirm modal border/glow, close `✕` hover, card hover borders/washes, fallback post card pattern, `¡NUEVA FECHA!` ping & `Agendar Fecha` button, and `Entrada Libre & Gratuita` emerald badge still green.
   - **Subpages (`/show` and `/gracias`):** Verify prism triangles, radial gradients, social pills, collapsible Mercado Pago donation card/spinner/amount buttons, `?status=failure` red alert (unchanged semantic red), and `Volver` / `Ver Web` links.
   - **Reversibility Smoke Test:** In browser DevTools console, run `document.documentElement.dataset.theme = 'classic'` and verify the entire site immediately reverts to classic neon magenta (`#ff00ff`) with full-intensity neon glow and zero brick-red remnants; then switch back to `'animals'`.

---

## Boundaries

- **Always:**
  - Follow the 4-step workflow in `AGENTS.md` (feature branch `feat/animals-50-theme`, never commit/push to `main`).
  - Keep pure black backgrounds, white/gray typography, layout geometry, spacing, and triangle dimensions identical.
  - Ensure all 3 routes (`/`, `/show`, `/gracias`), all 6 landing modals, and `MusicPlayer` read from the centralized CSS custom properties.
  - Include Vercel Preview Visual Review Notes (including the DevTools `data-theme="classic"` reversibility check and the manual Substack branding reminder) in the PR description.
- **Ask First:**
  - Changing any copy beyond the home footer string.
  - Modifying ESLint rules or refactoring pre-existing unrelated lint errors in `Landing.tsx`, `ShowPage.tsx`, or `MusicPlayer.tsx`.
  - Modifying `vercel.json`, `.env*`, or `package.json`.
- **Never:**
  - Install new npm packages or modify `package.json` / `package-lock.json`.
  - Apply CSS `filter` hacks or alter the cross-origin Substack `<iframe>` in `Landing.tsx`.
  - Add a user-facing theme switcher UI, new pages, or new sections.
  - Commit secrets or run `gh pr merge` (merging to `main` is strictly a human gate).

---

## Success Criteria

1. Setting `data-theme="animals"` on `<html>` renders Industrial Brick Red (`#D1493F`) and its derived hover/glow shades across every accent element on `/`, all 6 modals, `MusicPlayer`, `/show`, and `/gracias`.
2. Changing only `data-theme="animals"` to `data-theme="classic"` on line 2 of `index.html` cleanly reverts all colors, borders, SVG strokes, and glows across the entire app back to classic neon magenta (`#ff00ff`) with zero residual red accents.
3. Zero occurrences of `floyd-pink`, hardcoded `#ff00ff`, or hardcoded `rgba(255,0,255,...)` remain in `tailwind.config.js` or `src/**/*.tsx`.
4. Pure black background, white/gray typography, semantic status colors (`emerald` free-entry badge, `red` payment failure alert), triangle geometry, and navigation layout remain unchanged.
5. The home footer renders `TE CON FLOYD • PREPARANDO ANIMALS 50 ANIVERSARIO • 2027` with single spacing, original subtle typography (`text-white/20 text-xs tracking-widest uppercase`), and clean alignment on both mobile and desktop viewports.
6. The Substack `<iframe>` in `src/pages/Landing.tsx` is unchanged in code, and the manual Substack branding update is documented.
7. `npx tsc -b --noEmit` and `npm run build` pass with exit code `0`, with zero new ESLint errors or warnings introduced.

---

## Manual Operational Steps

Because the home newsletter form (`https://teconfloyd.substack.com/embed`) is a cross-origin Substack `<iframe>`:

1. **Before or immediately after merging to `main`:** Log in to the Té Con Floyd Substack publication dashboard → **Settings → Website → Theme / Branding** and update the publication **Accent Color** from `#ff00ff` (magenta) to `#D1493F` (Industrial Brick Red). Verify the embedded input border and `Suscribirse` button on `/` reflect `#D1493F`.
2. **When reverting to `classic` in the future:** Update `data-theme="classic"` in `index.html` and revert the Substack publication **Accent Color** back to `#ff00ff`.

---

## Out of Scope (Deferred)

- **User-facing theme switcher UI:** Deferred — the site is intentionally minimalist and seasonal themes are band-curated campaigns, not visitor preferences.
- **Custom local newsletter form replacing the Substack `<iframe>`:** Deferred — avoids backend subscription management and keeps scope strictly visual.
- **Theme-driven footer copy switching:** Deferred — future theme changes or reverts will carry different years/tour messaging and should be edited directly.
- **Layout, spacing, or triangle geometry changes:** Excluded — preserves the established minimalist visual identity.
- **New sections, pages, animations, or npm dependencies:** Excluded — strictly a v1 theme refresh.
- **Fixing pre-existing unrelated lint issues in legacy API/page files:** Deferred — keep the PR tightly scoped to the theme refresh.

---

## Open Questions

None. All ambiguities (Substack cross-origin `<iframe>` handling, 1-line developer code switch for reverting to classic pink, color-only scope of the switch, and final footer copy) were resolved prior to drafting this specification.
