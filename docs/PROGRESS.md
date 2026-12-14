# Progress

Curated history and architecture decisions of the XPUG Trento site.

## History

| Date | Milestone |
|---|---|
| 2026-12-11 | Started from a project template; adapted to Italian only, GitHub Pages, latest packages |
| 2026-12-11 | Teal theme from the logo, dark by default; home, event pages, footer with version badge |
| 2026-12-11 | Every event since January 2024 imported from Luma and the old posts (30 events, 21 speakers) |
| 2026-12-11 | Archive grouped by year with search and format filter; add-to-calendar menu and Google Maps link |
| 2026-12-11 | Hero with the particle mountains of the Nuxt loading screen, full screen on black |
| 2026-12-11 | Speakers page, talk proposal section, header navigation |
| 2026-12-11 | Theme switch circle, card lean and shine, pages without trailing slash |
| 2026-12-11 | Post-event materials, Luma checkout on upcoming events, hosts and community sections on the home |
| 2026-12-11 | Hand-written markup replaced with Nuxt UI components; organizers section removed |

The full trail is in `CHANGELOG.md`.

## Decisions

### Hosts ordered by how often they hosted (2026-12-13)

- **Decision:** "Chi ci ospita" lists the hosts by number of events hosted, ties broken by the most recent one (`groupEventHosts`, covered by `eventHosts.test.ts`). The order is computed from the events, never set by hand, and the count is not shown. On wide screens they sit five per row, the last row centred.
- **Why:** whoever hosted the group most comes first, and a new event reorders the list with nothing to maintain.
- **Rejected:** a single row with every logo (too narrow for the captions).

### One venue name: Spazio Contentissimo (2026-12-13)

- **Decision:** Spazio Giovani and Spazio Contentissimo are the same host; the site uses only "Spazio Contentissimo". Event addresses are unchanged.
- **Why:** two names listed one host twice. This overrides "the event graphic wins": the covers of 2026-09-30 and 2026-10-21 still say "Spazio Giovani".

### Started from a project template (2026-12-11)

Lint, commit hook, CI, i18n check and docs layout come from the template. Bilingual routing, the language switch, Circle Flags and the Cloudflare deploy were removed.

### Fully static site from Markdown and YAML

- **Decision:** events and speakers are files in `content/`, read by Nuxt Content and prerendered. Nuxt Studio and any admin section are dropped.
- **Why:** the data is small (30 events, 21 speakers) and changes a few times a month. Git is the editor, review and history. No server, no login to maintain.
- **Rejected:** Nuxt Studio (a login and a second place to edit, for a few edits a month); an admin section (needs a backend, which GitHub Pages does not have).

### GitHub Pages through Actions

- **Decision:** deploy with GitHub Actions to GitHub Pages (Source: GitHub Actions), no secrets.
- **Why:** the organization lives on GitHub; the repository is `xpugtn.github.io`, so the site is served at the root of the domain.
- **Rejected:** the template's Cloudflare Worker (a second account and secrets to manage for no gain).

### Work on `main` only (2026-12-11)

- **Decision:** no feature branches or pull requests. The checks and the deploy run on pushes to `main`; a push that only changes docs runs nothing.
- **Why:** one maintainer and the agents work on `main`, so `nuxt generate` is exercised by the same push that deploys, and a branch-only check would guard a flow the project does not use.

### Italian only, all copy through `t()`

- **Decision:** one locale, `it`, no URL prefix, no language switch. Every UI string stays in `i18n/locales/it.json` and goes through `t()`.
- **Why:** the group and its events are in Italian. Keeping the strings out of the templates leaves the door open to another locale and keeps `check:i18n` useful.
- **Rejected:** removing i18n altogether (copy would end up inline in components).

### Dark by default, teal from the logo, hero always dark

- **Decision:** `colorMode.preference: 'dark'`. The palette is built around the logo: teal as primary, `abyss` (dark teal) as neutral, `sunset` (the orange peak) as secondary. The hero is always dark, on the black of the Nuxt loading screen (`--color-hero`).
- **Why:** the mountains are light particles that need a dark ground; the logo gives the colors.
- **Rejected:** a hero that follows the color mode (the shader has a light mode, but the ink version was not worth tuning).
- **All the logo colors (2026-12):** the site read as monochrome, the neutral scale being teal too. White cards, warm section grounds, card borders cycling through the logo colors and a four-color stripe on the footer.
- **Rejected:** a solid orange and coral block for the talk proposal (too strong).

### Particle mountains ported from the Nuxt loading screen

- **Decision:** port `packages/ui-templates/templates/loading/shader` of nuxt/nuxt (MIT) into `app/components/landing/mountains/`, adapting only the glue: the palette is read from CSS tokens.
- **Full screen hero:** the shader sizes the peaks as a fraction of the canvas height. A short hero flattened them, so the hero is as tall as the screen.
- **Halo:** a soft dark radial gradient behind the text keeps the subtitle readable; the particles dim there instead of being cut away.
- **Winter snow kept on purpose:** the original's seasonal snow (Nov-Jan in the north) stays. `?winter` and `?winter=0` force it.
- **Rejected:** rebuilding it "inspired by" the original (trial and error on a shader already solved).

### Event dates in UTC, shown in Europe/Rome

- **Decision:** Nuxt Content stores date-times as UTC without a zone, so they are parsed as UTC and shown in Europe/Rome with `date-fns` and `@date-fns/tz`. Dates show no weekday.
- **Why:** the meetups are in Trento, whatever the visitor's zone; a zoneless value read as local time would shift by the visitor's offset.
- **Rejected:** `new Date(...)` and `toLocaleString` (depend on the visitor's zone and differ between server render and browser).

### Talk proposals through `mailto:`

- **Decision:** the form validates, then opens the visitor's mail client with the proposal prefilled. The recipient is the example address `proposte@example.com` until the group picks one.
- **Why:** GitHub Pages has no server to receive a POST.
- **Rejected:** Web3Forms and Formspree (a third party and an account holding the group's mail; a mail client needs neither).

### Speakers on one page, no per-speaker pages

- **Decision:** `/speaker` lists every speaker as a card with their talks; event pages link to `/speaker#slug`. Cards show initials until photos exist.
- **Why:** the data is thin (most gave one talk, 13 of 21 have no bio), so a page each would be empty.

### Pages as `name.html`

- **Decision:** `nitro.prerender.autoSubfolderIndex: false`, so `/eventi` is served from `eventi.html` and has no redirect to `/eventi/`.
- **Why:** URLs without a trailing slash, as the site links them.
- **Verified:** on 2026-12-11 GitHub Pages serves `name.html` even with the `name/` folder of the payload next to it; `/eventi/` with the slash is a 404.

### Card effects and theme switch

- **Decision:** the cards lean and shine (`usePointerLean`); the theme switch opens a circle from the click (`useThemeTransition`). The circle is scoped with `data-theme-transition` on `<html>`, so the card-to-page cover transitions keep working.
- **Why:** both are proven solutions, reused as they were; the data attribute avoids the two view transitions fighting.

### TypeScript 6, latest packages

- **Decision:** TypeScript is held at 6 (`vue-tsc` and `typescript-eslint` do not support 7 yet). `pnpm-workspace.yaml` sets `minimumReleaseAge: 0`: packages are taken at their latest release on purpose.

### `@valibot/to-json-schema` stays though nothing imports it

- **Decision:** keep the dependency.
- **Why:** Nuxt Content imports it in the chunk that turns the Valibot schemas of `content.config.ts` into JSON Schema (`dist/chunks/valibot.mjs`); it is an optional peer of Content, so removing it breaks the build.
