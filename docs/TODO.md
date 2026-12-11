# TODO

Loose observations and open questions.

- Copy Luma's look: an idea from the owner, not discussed yet. Ask what exactly to copy (cards, event page layout, colours) before starting.
- "From Code to Cloud" (2026-11-05): the date and time are inferred, and it has no speaker. Check it against Luma or the group.
- Speaker photos: the organizers have them; add each as `public/images/speakers/<slug>.jpg` and set `photo` in the speaker's YAML.
- 13 speakers have no bio.
- The three events without a cover (Trunk Based Development, Artifacts evolution, From Code to Cloud) show the logo.

## Code quality audit (2026-12-11)

Medium severity:

- `VersionBadge.vue:28-32` and `app/utils/updated-label.ts:4-16` duplicate `formatElapsed`, `formatUpdatedAt` and `RELATIVE_UNITS` from `shared/utils/timeSince.ts`, whose exports stay unused.
- The event format list is declared four times (`content.config.ts:30`, `app/utils/eventFilters.ts:1`, `app/utils/eventFormats.ts:7-15`, `shared/schemas/talkProposal.ts:3`): import the shared constant and test that the copies stay in sync.

Low severity:

- Optional content fields are typed `undefined` but arrive `null` (`app/utils/eventCalendar.ts:9,12,15`, `app/utils/eventFilters.ts:10`): encode the `null` contract as `app/utils/eventCover.ts` does.
- `speaker/SpeakerCard.vue:87-108` renders the "Talks" heading over an empty list when the speaker has no events: add `v-if="events.length"`.
- `event/EventCard.vue:29` repeats the title in the cover `alt`: make the card cover decorative (`alt: ''`) and keep the descriptive alt on the detail page.
- `AppFooter.vue:4` bakes the build year into the static output: compute it after mount to avoid the New Year off-by-one and the hydration mismatch.
- The tablists in `event/EventFilters.vue:52` and `TalkProposalForm.vue:80` have no accessible name: add `aria-label` or `aria-labelledby`.
- `i18n/locales/it.json:88` hardcodes "50 caratteri" while the minimum is `ABSTRACT_MINIMUM_LENGTH`: pass it as a parameter like the hint does.
- `FooterEntry.vue:21-29` hand-styles a `NuxtLink`: use `UButton variant="link"` or `ULink`.
- `app/utils/pointerLean.ts:11-15` divides by a possibly 0×0 box, writing `NaN` into the CSS variables: guard it and test the edge.
- `app/utils/eventCalendar.ts:73-93` claims RFC 5545 but does not fold lines at 75 octets: add folding and test escaping and omitted fields.
- `app/utils/updated-label.ts` is the only kebab-case util file: rename it to camelCase with its test.
- `app/utils/cssColor.ts:22,29` needs `as unknown as` to build the tuple: return a real tuple.
- `vitest.config.ts:18-25` lists the nonexistent `server/` in coverage: drop it.
- `eslint.config.mjs` drifts from the `personal/nuxt-template` copy (trailing comma, position of the project block): align it at the next sync.

### Unused code (same audit)

- `app/utils/icons.ts:10,11,14,35`: `externalLink`, `chevronDown`, `menu` and `googleMaps` are never referenced (no dynamic `ICONS[...]` access); remove them. Nuxt Icon still bundles them because the literal name is in the file (45 icons, ~11 KB).
- `package.json:35`: `@valibot/to-json-schema` is never imported (`content.config.ts` passes the Valibot schema directly): remove it and verify with a `generate`.
- `vitest.config.ts:18-25`: the coverage glob includes the nonexistent `server/**/*.ts` (already listed above).
- Left alone on purpose: the `formatElapsed`/`formatUpdatedAt`/`formatUpdatedDate` exports of `shared/utils/timeSince.ts` (shared with `nuxt-template`, and the duplication item above should consume them instead), `public/favicon.ico` (Nuxt SEO links it in the generated HTML), and the 27 `@theme` tokens fallow reports as unused (Nuxt UI reads them at runtime through `--ui-color-*`).
