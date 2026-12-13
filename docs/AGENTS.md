# Agent conventions

Rules for AI agents working in this repo. Human conventions (lint, commits) are in the root `README.md`.

## Stack

Nuxt 4, Nuxt UI 4, Tailwind CSS 4, Nuxt Content 3, `@nuxtjs/i18n` (Italian only, no URL prefix), Nuxt SEO, Nuxt A11y, VueUse. Static site built with `nuxt generate` and published on GitHub Pages by GitHub Actions. There is no server code.

## Checks

Before a commit: `pnpm lint`, `pnpm typecheck`, `pnpm test`, `pnpm check:i18n`, `pnpm fallow:dead-code`. CI runs the same.

## Shared files

`eslint.config.mjs`, `.githooks/commit-msg` and `scripts/check-i18n-keys.mjs` carry a version number and are shared with the project template: change them there first, bump the version, add a line to `architecture/shared-files.md`, then copy.

## Footer

The footer is a dark band in both color modes: it uses the `--color-footer*` tokens in `main.css` (abyss 950 surface, so deeper than the dark page). Use those tokens, not `text-muted` or `border-default`, for anything inside it.

## Project rules

- **Component names** come from Nuxt's folders, with no project prefix. The file name is the whole component name, folder included (`event/EventCard.vue` is `<EventCard>`), so a search for the tag finds the file.
- The repository is public: docs, comments and commit messages do not name other private projects, not even as the source of ported code.
- **Content dates are UTC.** Nuxt Content stores a date-time as `2026-12-10 17:45:00`, in UTC without a zone. Never `new Date(event.date)`: use `parseEventTimestamp` and the other helpers in `app/utils/eventDate.ts`, which show the time in Europe/Rome. Frontmatter is written in UTC (`...T17:45:00.000Z`).
- **A missing optional field is `null`.** Nuxt Content stores it as `null`, not `undefined`. Handle both, as `app/utils/eventCover.ts` does.
- **Every string through `t()`.** The site is Italian only, but copy lives in `i18n/locales/it.json`, with `const { t } = useI18n()` in the component. Run `pnpm check:i18n`. Event and speaker text is content, not UI copy.
- **Icons through `ICONS`** (`app/utils/icons.ts`), never a raw `i-lucide-...` string in a component. The Luma star is the custom `brand` collection (`ICONS.luma`).
- **Colors only as tokens** in the `@theme` block of `app/assets/css/main.css`. Hex appears only in token definitions.
- **The event graphic wins.** When an event's title, venue or speaker role differs between its graphic and the content, follow the graphic. File names, and so URLs, stay as they are.
- **Content schema first.** A new event or speaker field goes in `content.config.ts` (Valibot), then in the UI. Fields stay optional unless every event has them.
- **Speaker slug** is the file name in `content/speakers/` without extension. Events reference it in `speakers`; use `speakerSlug` from `app/utils/speakers.ts`.
- **Pure logic in `app/utils/`**, imported explicitly (`import { ICONS } from '~/utils/icons'`) so Vitest can load it without auto-imports. Unit-test it.
- **Contrast 4.5:1 (Lighthouse).** `main.css` overrides `--ui-text-muted` and, in light mode, `--ui-primary`, `--ui-secondary` and `--ui-error`, because Nuxt UI's defaults fall short on this palette. Use those semantic colors, not a raw `text-teal-500`, and check a new text color in both modes.
- **The hero is always dark** (`dark` class on `UPageHero`, ground `--color-hero`). Do not make it follow the color mode.
- **Theme switch and view transitions.** `useThemeTransition` sets `data-theme-transition` on `<html>` while the circle runs; `main.css` scopes its rules to that attribute so card-to-page cover transitions keep working. Do not drop the attribute.
- **Static output.** No server routes, no `useFetch` to own endpoints, no secrets. Anything needing a server is a decision for `PROGRESS.md`.
- **No code in docs commits.** A push that only changes `docs/` or root `.md` files does not run CI.
