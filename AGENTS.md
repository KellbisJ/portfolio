# Portfolio — mechanics

Visual tokens and type ramp: `DESIGN.md` (read for visual work). Product truth — audience, purpose, positioning, claims: `PRODUCT.md` when present (local-only and gitignored). `.impeccable/` gitignored too.

## Commands

- `pnpm dev` — Vite dev server, `http://localhost:5173/portfolio/` (base path in `vite.config.js`).
- `pnpm build` — production build to `dist/`; multi-page inputs are auto-discovered in `vite.config.js` (main, `articles/`, each `articles/<slug>/` except `_`-prefixed folders).
- `pnpm preview` — serve `dist/` on port 4173.
- There is **no working test script** (`package.json` `test` is a placeholder that exits 1) and no lint gate installed. Never claim tests pass; verification is build + looking (below).
- Deploy: push to `master` → `.github/workflows/deploy.yml` (pnpm 8 / Node 20, `pnpm install`, `pnpm run build`, upload `dist/` to GitHub Pages).
- Package manager is pnpm (`pnpm-lock.yaml`); do not use npm (the repo's `devEngines` rejects it).

## CSS loading — read before adding a stylesheet

- Tokens: `src/styles/colors.css`. Home styles consolidated in `src/index.css`. Shared placard styles: `src/styles/card.css`. Article pages: `src/styles/article.css`.
- Home (`index.html` → `src/index.js`) and the articles index (`src/articles-index.js`) load their CSS through **JS imports in the entry file**. Article detail pages load `colors.css` + `article.css` via `<link>` (see `articles/_template/index.html`) and that works in dev and build — leave working patterns alone.
- Do not add a new `<link>` to `src/styles/*.css` for the JS-rendered pages: the `card.css` link silently failed to apply under `pnpm dev` on both pages (production build was fine). After any CSS change, confirm in dev that the styles actually apply (screenshot or computed style) — a passing build proves nothing about dev.

## Layout and entries

- `index.html` → `src/index.js` (home). `articles/index.html` → `src/articles-index.js`. `articles/<slug>/index.html` are bilingual static pages: one `<section data-article-lang>` per language on the same page, ES/EN switch via `src/article.js`; both sections render stacked without JavaScript.
- Components: `src/components/<name>/index.js`, DOM builders returning a container element. Shared card: `src/components/card/index.js` (`createCard`, `resolveCover`) — media / header / content / footer regions, heading link stretched over the card, footer links above the overlay (CSS in `card.css`, incl. container queries and subgrid rows).
- Sections are registered **once** in `src/components/layout-initializer/index.js` (the `sections[]` array: id, icon, ES/EN labels) and appended via `makeSection` in the same order — nav links and scroll-spy derive from that array. A new section needs both entries, in matching order.
- Legacy note: the `.study-card` CSS block in `src/index.css` is not referenced by any JS. New placards use `.card`.

## Rendering and language conventions

- Every user-facing string exists in ES and EN. Components keep a local `TEXT` map, render via `render(lang)`, and re-render on `languageChanged` (the emitter in `src/language/`); grids are rebuilt by clearing `innerHTML` and re-appending cards. The chosen language persists in `localStorage` (`portfolio-language`, `es`/`en`) and is shared by the home page and article pages; article card links append `?lang=es|en` for the active UI language.
- `SITE` in `src/data/site.data.js` is the single source for email/GitHub on the JS-rendered pages. Never hardcode them in components.

## Data contracts

- `src/data/articles.data.js` — one record per article. `slug` is the folder name, `url` is `articles/<slug>/`; `sortedArticles` sorts by `date` descending. Articles are bilingual by default: no `primaryLanguage` field, cards show the date only (plate: year), and each article page publishes both language bodies. `cover: { src, altEs, altEn } | null` — null renders the typographic plate; images ~1200px WebP, 16:10 crop-safe centre.
- `src/data/certifications.data.js` — newest first; display order is the register number. `descriptionEs/descriptionEn` stay `null` until their text is user-approved; `cover` follows the same contract as articles.
- `src/components/projects/projects.data.js` — `visibility: "public"` cards use `imageBackground` with overlay text; `visibility: "private-report"` entries link reports via `reportUrl`, which must exactly match an article `url` (that match is how the card reuses the article's cover and meta — never duplicate them onto the project).
- Never invent factual claims (certification content, availability, outcomes). Empty fields shipping as plates/nulls are correct; invented copy is not.

## Visual authority

- `DESIGN.md` holds the tokens (colors, type ramp, spacing) and the incumbent system: cartouche headings, ruled cells/rows, full-bleed image cards for Work only. Extend that system; do not introduce a second visual language for a new section.

## Verify a UI change

1. `pnpm build` must pass.
2. Look at the result in dev (`pnpm dev`, port 5173) or preview (4173): desktop and mobile widths, every touched section, including empty states (no-cover plates).
3. If CSS changed, confirm the new styles actually apply in dev (see CSS loading above).
4. Toggle ES/EN and confirm the touched sections re-render; keyboard-tab to a card link and confirm the focus ring lands on the card.
