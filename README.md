# XPUG Trento

The community site of XPUG Trento (eXtreme Programming User Group Trento), live at <https://xpugtn.github.io>. It lists every meetup since January 2024 (talks and coding dojos), the speakers, the venues that hosted them, and a form to propose a talk. The site is in Italian only, dark by default.

It is fully static: events, speakers and hosts are Markdown and YAML files in `content/`, rendered by Nuxt Content, prerendered with `nuxt generate` and published on **GitHub Pages** from GitHub Actions. There is no server code and no admin area: editing the site means editing files in this repository.

| Where | Link |
|---|---|
| Site | <https://xpugtn.github.io> |
| Repository | <https://github.com/XPUGTN/xpugtn.github.io> |
| Telegram | <https://t.me/xpugtn> |
| Luma (event registration) | <https://luma.com/xpugtn> |

## What's inside

| Area | Tools |
|---|---|
| Framework | [Nuxt 4](https://nuxt.com) with the `app/` source root, TypeScript 6 |
| UI | [Nuxt UI 4](https://ui.nuxt.com) and Tailwind CSS 4; Lucide and Simple Icons sets, plus a custom `brand` collection (the Luma star) |
| Content | [Nuxt Content 3](https://content.nuxt.com): `events`, `speakers` and `hosts` collections validated with Valibot |
| Dates | `date-fns` and `@date-fns/tz` (Europe/Rome) |
| i18n | [`@nuxtjs/i18n`](https://i18n.nuxtjs.org): one locale (`it`), no URL prefix |
| SEO | [Nuxt SEO](https://nuxtseo.com): sitemap, robots, canonical links, schema.org |
| Accessibility | [Nuxt A11y](https://github.com/nuxt/a11y): axe checks in dev |
| Utilities | [VueUse](https://vueuse.org) |
| Landing | WebGL2 particle mountains, ported from the Nuxt loading screen |
| Quality | ESLint (`@nuxt/eslint` plus `eslint-plugin-better-tailwindcss`), `vue-tsc`, [Fallow](https://fallow.tools) |
| Tests | [Vitest](https://vitest.dev) with v8 coverage |
| Deploy | [GitHub Pages](https://docs.github.com/pages), from GitHub Actions |

Requirements: Node 26 (pinned to 26.13.0 through `volta`) and pnpm 12.

## Getting started

```sh
git clone https://github.com/XPUGTN/xpugtn.github.io.git
cd xpugtn.github.io
pnpm install   # also runs nuxt prepare and activates the commit hook
pnpm dev
```

The dev server listens on <http://localhost:3000>. To check what GitHub Pages will serve, run `pnpm generate` and then `pnpm preview`.

## Adding and updating content

The collections and their fields are defined in `content.config.ts`. A file that breaks the schema fails the build.

### An event

Create `content/events/YYYY-MM-DD-title-slug.md`. The file name (without `.md`) is the URL: `/eventi/<file name>`.

```md
---
title: LLM@localhost
date: 2026-12-10T17:45:00.000Z
endDate: 2026-12-10T20:00:00.000Z
format: talk
speakers:
  - gianni-bombelli
location:
  name: Spazio Contentissimo
  address: Via Piave, 7, 38122 Trento TN
luma:
  url: https://luma.com/gn2crip4
  eventId: evt-3XR9LzvCcdIWztq
cover: /images/events/2026-12-10-llm-at-localhost.webp
---

**Subtitle in bold**

The description, in Markdown.
```

| Field | Required | Notes |
|---|---|---|
| `title` | yes | Shown on cards and as the page title |
| `date` | yes | Start, ISO timestamp **in UTC** (`Z` at the end). 18:45 in Trento in winter is `17:45Z` |
| `endDate` | no | Same format. Without it, calendars get a two-hour event |
| `format` | yes | `talk` or `coding-dojo` |
| `speakers` | yes | File names of `content/speakers/` without extension, one or more, shown in this order. Use `[]` when unknown |
| `location.name`, `location.address` | no | Both optional. The address builds the Google Maps link and the calendar location |
| `luma.url`, `luma.eventId` | no | The Luma page (shown as the register button) and its `evt-...` id. Absent before autumn 2025 |
| `recap.slides`, `recap.recording`, `recap.photos` | no | Links to the materials, added after the event |
| `cover` | no | A path under `public/`, such as `/images/events/<file name>.webp`. Absent: the logo is shown |

The Markdown body is the description shown on the event page.

The cover goes in `public/images/events/`, named like the event file. It is shown 16:9 (`aspect-video`, cropped), so use a 16:9 image, such as the event graphic.

### A speaker

Create `content/speakers/name-surname.yml`. The file name is the slug the events list in `speakers`, and the anchor of the card (`/speaker#name-surname`).

```yaml
name: Alessio Coser
role: Software developer
bio: |
  A short biography.
photo: /images/speakers/alessio-coser.webp
links:
  linkedin: https://www.linkedin.com/in/...
  github: https://github.com/...
  website: https://...
```

Only `name` is required. `photo` is a path under `public/images/speakers/`; without it the card shows the initials. `links` accepts any key, but only `linkedin`, `github` and `website` get an icon.

### After an event

Add the links to the slides, the recording and the photos to the event file. Each one is optional, and the event page shows a button for those present.

```yaml
recap:
  slides: https://...
  recording: https://...
  photos: https://...
```

### A host

The home lists the venues of the events (`location.name`). To give one a logo and a link, create `content/hosts/name.yml`:

```yaml
name: Afliant
logo: /images/hosts/afliant.svg
lightThemeLogo: /images/hosts/afliant-light-theme.svg
url: https://afliant.com
```

`name` is required and must match the events' `location.name`. `logo` is shown in the dark theme, and in the light one too unless there is a `lightThemeLogo`. All the fields are in [`docs/architecture/content.md`](./docs/architecture/content.md).

## Project structure

```
app/
├── app.vue              UApp with the Nuxt UI locale, <html lang>, default description
├── error.vue            translated 404 and generic error page, noindex
├── app.config.ts        Nuxt UI colors and component themes
├── assets/
│   ├── css/main.css     Tailwind, Nuxt UI, the @theme tokens, view transition rules
│   └── icons/luma.svg   custom icon collection "brand"
├── layouts/default.vue  header (navigation, Telegram, color mode), proposal section, footer
├── pages/
│   ├── index.vue        landing: hero, latest events, hosts, community
│   ├── eventi/index.vue archive, grouped by year, with search and format filter
│   ├── eventi/[slug].vue event page
│   └── speaker.vue      all speakers on one page
├── components/
│   ├── landing/         hero, latest events, hosts, community, mountains canvas and shaders
│   ├── event/           card, meta, calendar, filters, badge, speakers, materials, registration
│   ├── speaker/         speaker card
│   └── ...              footer, color mode switch, version badge, talk proposal form
├── composables/         usePointerLean, useThemeTransition
└── utils/               pure helpers: dates, covers, filters, calendar, hosts, icons, talk proposal
content/
├── events/              one .md per event
├── speakers/            one .yml per speaker
└── hosts/               one .yml per venue with a logo or a link
content.config.ts        collections and schemas
i18n/locales/it.json     every UI string
public/images/           events/ covers, hosts/ logos, speakers/ photos
shared/                  talkProposal schema, event formats, timeSince
scripts/                 check-i18n-keys.mjs, shared-status.mjs
test/unit/               Vitest unit tests
docs/                    project documentation (see below)
.githooks/commit-msg     commit message format
.github/workflows/ci.yml checks, build and deploy
```

## Scripts

| Script | What it does |
|---|---|
| `pnpm dev` | Dev server |
| `pnpm dev:clean` | Clears the Nuxt caches (`nuxt cleanup`), then starts the dev server |
| `pnpm build` | `nuxt build` |
| `pnpm generate` | Prerenders the site into `.output/public` |
| `pnpm preview` | Serves the generated output locally |
| `pnpm lint` / `pnpm lint:fix` | ESLint, with a content-based cache |
| `pnpm typecheck` | `nuxt typecheck` (vue-tsc) |
| `pnpm test` / `pnpm test:watch` | Vitest, once or in watch mode |
| `pnpm test:coverage` | Vitest with v8 coverage over `app/`, `server/` and `shared/` |
| `pnpm check:i18n` | Translation keys used in code exist in `it.json` |
| `pnpm shared:status` | Compares the `@shared` files of every project under `Coding/` with the copies here |
| `pnpm fallow:dead-code` | Unused files, exports and dependencies |
| `pnpm fallow:dupes` | Duplicated code |
| `pnpm fallow:health` | Complexity score, hotspots and refactoring targets |
| `pnpm fallow:audit` / `pnpm fallow:security` | Full audit / security candidates |

## Conventions

### Lint rules

`eslint.config.mjs` extends the `@nuxt/eslint` config. The stylistic defaults are set in `nuxt.config.ts`: 2-space indent, single quotes, no semicolons, no trailing commas, `1tbs` braces. On top of that it adds:

- **No relative imports** in `app/`, `server/`, `shared/` and `test/`: use the Nuxt aliases `~/`, `~~/` and `#shared/`.
- **Canonical Tailwind classes**: `size-[18px]` must be written `size-4.5`, `text-xl leading-normal` must be `text-xl/normal`. Classes inside Nuxt UI `:ui` objects are checked too.
- **At most 2 attributes on a single-line Vue tag**: from 3 attributes on, one per line.
- **Multi-line destructures** from 4 names on.
- **100-character lines**. Strings, comments, URLs and `class` lists are exempt.
- **Fixed block order** in Vue files: `<script>`, `<template>`, `<style>`.
- `eqeqeq`, and `any` as a warning (allowed in tests).

Lint warnings are treated as errors.

### Icons

Every icon name lives in `ICONS` in `app/utils/icons.ts`, written out in full (`'i-lucide-arrow-right'`), so the Nuxt Icon scan bundles it. Components write `:icon="ICONS.arrowRight"` and never repeat a raw `i-...` string. A unit test checks that every name uses the dash form.

### Colors

No raw colors in components or CSS. Every color is a `--color-*` token in the `@theme` block of `app/assets/css/main.css`; hex appears only there. The mountains read their palette from those tokens at runtime.

### i18n

The site is Italian only, but every visible string still goes through `t()`, with its key in `i18n/locales/it.json`. `pnpm check:i18n` fails when a literal `t('...')` key is missing. Keys built from template literals can't be checked statically.

### Commit messages

The hook in `.githooks/commit-msg` enforces this format:

```
<type>(<scope>)?!?: <gitmoji> <description>

feat(events): ✨ add the archive page
fix(home): 🐛 make the hero subtitle readable
feat!: 💥 rename the content collections
```

- **Types:** `feat`, `fix`, `docs`, `style`, `refactor`, `perf`, `test`, `build`, `chore`, `ci`, `revert`.
- **Emoji:** any of the 75 [gitmojis](https://gitmoji.dev/), not tied to the type.
- **Breaking changes** (`!`) must use 💥.
- Merge, revert, fixup and squash commits pass untouched.

## Testing

Unit tests live in `test/unit/*.test.ts` and run in a plain Node environment. There is no Nuxt runtime and no auto-imports, so a tested file imports what it uses. The `~`, `~~` and `#shared` aliases resolve through `vitest.config.ts`. They cover the pure helpers (dates, covers, filters, calendar links, materials, hosts, talk proposal, speakers, color parsing, icons). Details in [`docs/architecture/testing.md`](./docs/architecture/testing.md).

Component tests and Playwright are not set up: add them when a real mount or a browser flow is worth it.

## CI and deploy

`.github/workflows/ci.yml` runs on every push and on manual runs, except a push that only changes `docs/` or the root `.md` files.

| Job | When | What it does |
|---|---|---|
| `ci` | every push | Translation keys, dead code, lint (with a cached result), typecheck, tests |
| `build` | pushes to `main`, manual runs, alongside `ci` | `pnpm run generate`, uploaded as a Pages artifact |
| `deploy` | after both pass | Publishes the artifact with `actions/deploy-pages` |

A newer push cancels a superseded run on other branches, but never a run on `main`, which may be deploying. Node comes from `volta.node` in `package.json`, so CI and local work run the same version.

### Deploy

A repository admin sets *Settings, Pages, Build and deployment, Source* to **GitHub Actions** once. No secrets are needed: the `deploy` job gets its token from the `pages: write` and `id-token: write` permissions. The repository is named `xpugtn.github.io`, so the site is served from the root of `https://xpugtn.github.io`. A push to `main` that only touches docs does not redeploy.

## Documentation layout

`docs/` follows the same taxonomy in every project:

| File | Purpose |
|---|---|
| `README.md` | Index and reading order |
| `AGENTS.md` | Conventions for AI agents working in the repo |
| `PROGRESS.md` | Curated history and architecture decisions (ADRs) |
| `CHANGELOG.md` | Raw commit trail, newest first |
| `BACKLOG.md` | Committed, ranked work (P1-P3, effort) |
| `TODO.md` | Loose observations and open questions |
| `architecture/` | One doc per concern: content, landing, routes, talk proposals, deploy, testing, shared files |
| `audits/` | Dated reports, named `YYYY-MM-DD-name.md` |

`CLAUDE.md` at the root points agents to `docs/AGENTS.md`.

## Shared files across projects

Three files carry a version number in their header and are meant to stay identical across every project started from `project-template`:

- `eslint.config.mjs` (the part above `// Project-specific blocks go below this line`)
- `.githooks/commit-msg`
- `scripts/check-i18n-keys.mjs`

To change one: edit it in `project-template` first, bump its version, record what changed in `docs/architecture/shared-files.md`, then copy it into each project. Projects only add their own blocks (generated-file ignores, project CSS classes, per-file overrides) below the marker line.

App code shared the same way carries a machine-readable first line (after a project's own path comment, where it has one):

```ts
// @shared timeSince v1 (keep the copies identical: change it in the template first, bump the number)
```

| Piece | Files |
|---|---|
| `timeSince` | `shared/utils/timeSince.ts`, `test/unit/shared/timeSince.test.ts` (the test may sit elsewhere in a project, its content stays the same) |

`pnpm shared:status` lists every marked file in the projects under `Coding/` as up to date, outdated or changed locally. `node scripts/shared-status.mjs --write <name> <project folder>` copies the canonical version over a project's marked copy, keeping its path comment; it refuses a locally changed copy unless `--force` is added. The first copy into a project is by hand. This is a stopgap before a Nuxt layer.

## Known limitations

- **Static only.** GitHub Pages serves files: there is no server route. Talk proposals open the visitor's mail client instead of posting to a server.
- **The proposal address is an example** (`proposte@example.com` in `app/utils/talkProposal.ts`) until the group picks a real one.
- **Generated OG images are off** (`ogImage: false`). Nuxt OG Image needs `@nuxt/fonts` 1.0, while Nuxt UI 4.13 still brings 0.14. Pages can set `og:image` by hand until then.
- **13 of 21 speakers have no bio**, and one has no photo (the card shows the initials).
- **Three events have no cover** and show the logo; one of them ("From Code to Cloud") has an inferred date and no speaker.
- **No trailing slash.** Pages are `eventi.html`, so `/eventi/` with the slash is a 404.
- **WebGL2 required for the mountains.** Without it, or on a software renderer, the hero shows only the text.

## License

[MIT](./LICENSE). The app skeleton started from the official [Nuxt UI starter template](https://github.com/nuxt-ui-templates/starter), through `project-template`. The particle mountains are ported from the Nuxt loading screen (MIT, see `docs/architecture/landing.md`).
