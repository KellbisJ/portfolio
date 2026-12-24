# Portfolio — mechanics

Visual tokens and type ramp: `DESIGN.md` (read for visual work). Product truth — audience, purpose, positioning, claims: `PRODUCT.md` when present (local-only and gitignored). `.impeccable/` gitignored too.

## Commands

- `pnpm dev` — Vite dev server, `http://localhost:5173/portfolio/` (base path in `vite.config.js`).
- `pnpm build` — production build to `dist/`; multi-page inputs are auto-discovered in `vite.config.js` (main, `articles/`, each `articles/<slug>/` except `_`-prefixed folders).
- `pnpm preview` — serve `dist/` on port 4173.
- `pnpm resume` — renders the CV PDFs (`resume/dist/Kellbis-Salazar-CV-{en,es}.pdf`; `--lang en|es` for one) from the site data files plus the gitignored `resume/private.json` (copy `resume/private.example.json`: phone, LinkedIn URL, photo, experience, education). Template: `resume/template.js`. `projects` in `private.json` picks which public projects appear, in listed order (empty = all). PDFs, private data and cached fonts/photo are gitignored.
- There is **no working test script** (`package.json` `test` is a placeholder that exits 1) and no lint gate installed. Never claim tests pass; verification is build + looking (below).
- Deploy: push to `master` → `.github/workflows/deploy.yml` (pnpm 8 / Node 20, `pnpm install`, `pnpm run build`, upload `dist/` to GitHub Pages).
- Package manager is pnpm (`pnpm-lock.yaml`); do not use npm (the repo's `devEngines` rejects it).

## CSS loading — read before adding a stylesheet

- Tokens: `src/styles/colors.css`. Home styles consolidated in `src/index.css`. Shared placard styles: `src/styles/card.css`. Article pages: `src/styles/article.css`.
- Home (`index.html` → `src/index.js`) loads `colors.css` + `index.css` via head `<link>`s and `card.css` via JS import; `src/index.js` also mounts the fixed WebGL field (`src/components/field/index.js`) on the `<canvas id="field">` in `index.html`. The articles index (`articles/index.html` → `src/articles-index.js`) loads `colors.css` + `article.css` + `card.css` via head `<link>`s (`../src/styles/…`, render-blocking — without them the shell paints unstyled in dev until the JS-imported CSS arrives) **and** via JS imports in the entry file; Vite dedupes them to the same assets in the production build. Article detail pages load `colors.css` + `article.css` via `<link>` (see `articles/_template/index.html`) — leave working patterns alone.
- A `<link>` to `src/styles/*.css` whose href resolves at the wrong depth (missing `../`, or absolute without the `/portfolio/` base) fails silently under `pnpm dev` while the production build looks fine. After any CSS change, confirm in dev that the styles actually apply (screenshot or computed style) — a passing build proves nothing about dev.

## Layout and entries

- `index.html` → `src/index.js` (home). `articles/index.html` → `src/articles-index.js`. `articles/<slug>/index.html` are bilingual static pages: one `<section data-article-lang>` per language on the same page, ES/EN switch via `src/article.js`; both sections render stacked without JavaScript.
- Components: `src/components/<name>/index.js`, DOM builders returning a container element. Shared card: `src/components/card/index.js` (`createCard`, `resolveCover`) — media / header / content / footer regions, heading link stretched over the card, footer links above the overlay (CSS in `card.css`, incl. container queries and subgrid rows).
- Sections are registered **once** in `src/components/layout-initializer/index.js` (the `SECTIONS` array: id, ES/EN nav label and section title, `inSheet`, content builder) — nav links, numbered section heads, and scroll-spy derive from that array. A new section needs one config entry in matching order.

## Rendering and language conventions

- Every user-facing string exists in ES and EN. Components keep a local `TEXT` map, render via `render(lang)`, and re-render on `languageChanged` (the emitter in `src/language/`); grids are rebuilt by clearing `innerHTML` and re-appending cards. The home nav carries the ES/EN switch (`src/components/language-switch/index.js`); the chosen language persists in `localStorage` (`portfolio-language`, `es`/`en`) and is shared by the home page and article pages; article card links append `?lang=es|en` for the active UI language.
- `SITE` in `src/data/site.data.js` is the single source for email/GitHub on the JS-rendered pages. Never hardcode them in components.
- Data modules and Node scripts import `LANGUAGES` from `src/language/codes.js` (pure, no DOM); `src/language/index.js` owns the DOM-bound state and re-exports it. The resume generator reads the site data files directly — keep them Node-importable.

## Data contracts

- `src/data/articles.data.js` — one record per article. `slug` is the folder name, `url` is `articles/<slug>/`; `sortedArticles` sorts by `date` descending. Articles are bilingual by default: no `primaryLanguage` field, cards show the date only (plate: year), and each article page publishes both language bodies. `cover: { src, altEs, altEn } | null` — null renders the typographic plate; images ~1200px WebP, 16:10 crop-safe centre. Body figures are optional page content, not record fields: a `<figure>` after the paragraph it illustrates, `src` an ImageKit URL the user supplies per paragraph, `alt` localized per section, `<figcaption>` only when the user supplies one. A pure-text article is correct. The home Articles section features only `sortedArticles[0]`, shows the total count, and links to `/articles/` for the full filterable list; keep it that way as records grow.
- `category` is the kind of piece — controlled vocabulary `research` | `books` | `notes` (order exported as `articleCategories`). The `/articles/` switch offers All plus only the categories present in the records; home entries are labelled by category. Provenance is not a category: `relatedProject` stays free text (exact project name or a generic descriptor, chosen per article) and private/public status lives on the project record. Tags are localized in the record as `tagsEs`/`tagsEn`, matching each language section's tag list on the page — never a single shared list, which shipped mixed-language tags on cards.
- `src/data/certifications.data.js` — newest first; display order is the register number. `descriptionEs/descriptionEn` stay `null` until their text is user-approved; `cover` follows the same contract as articles.
- `src/components/projects/projects.data.js` — `visibility: "public"` entries render in the Work ledger with `imageBackground` as the row thumbnail; `visibility: "private-report"` entries are excluded from Work and surface in the Articles aside when `reportUrl` exactly matches an article `url` (never duplicate the article's cover or meta onto the project).
- Never invent factual claims (certification content, availability, outcomes). Empty fields shipping as plates/nulls are correct; invented copy is not.

## Visual authority

- `DESIGN.md` holds the tokens (colors, type ramp, spacing) and the incumbent system: the paper sheet over the contour field, ruled ledger rows, numbered section heads, the certification register, and the article placard. Extend that system; do not introduce a second visual language for a new section.

## Verify a UI change

1. `pnpm build` must pass.
2. Look at the result in dev (`pnpm dev`, port 5173) or preview (4173): desktop and mobile widths, every touched section, including empty states (no-cover plates).
3. If CSS changed, confirm the new styles actually apply in dev (see CSS loading above).
4. Toggle ES/EN and confirm the touched sections re-render; keyboard-tab to a card link and confirm the focus ring lands on the card.
