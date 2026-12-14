# Testing

How unit tests run here and what they cover.

- Unit tests with Vitest in `test/unit/*.test.ts`, on pure modules: no Nuxt runtime and no auto-imports, so tested files import what they use (`import { ICONS } from '~/utils/icons'` in utilities).
- The Nuxt aliases `~`, `~~` and `#shared` resolve through `vitest.config.ts`.
- `pnpm test:coverage` measures every `.ts` file under `app/`, `server/` and `shared/`. `.vue` files are not measured.
- Component tests (`@nuxt/test-utils`) and Playwright are not set up. Add them when a real mount or a browser flow is needed.

## Tests

| File | Covers |
|---|---|
| `cssColor.test.ts` | `parseCssColor`: hex and `rgb()` forms into 0..1 channels |
| `eventCalendar.test.ts` | Google Calendar link, `.ics` content, Maps link, location text |
| `eventCover.test.ts` | Cover fallback to the logo, `null` handling, transition name |
| `eventDate.test.ts` | UTC parsing, Rome formatting, year grouping, upcoming check |
| `eventFilters.test.ts` | Search (accents, speakers) and format filter |
| `eventFormatStyles.test.ts` | A badge color and icon for each event format |
| `eventStructuredData.test.ts` | The schema.org `Event` of an event page |
| `eventHosts.test.ts` | Hosts grouped from the events and joined with their details |
| `eventMaterials.test.ts` | The post-event materials present, in a fixed order |
| `icons.test.ts` | Every `ICONS` name uses the dash form |
| `peakAccents.test.ts` | The logo colors cycling over a list of cards |
| `pointerLean.test.ts` | Card lean angles |
| `speakers.test.ts` | Speaker slug and events grouped by speaker |
| `talkProposal.test.ts` | Schema validation and the `mailto:` message |
| `winter.test.ts` | Season by hemisphere and the `?winter` override |
| `shared/timeSince.test.ts` | The shared `timeSince` helper |

Not covered: the Vue components, the mountains renderer (WebGL) and the content schemas, which Nuxt Content checks at build time.
