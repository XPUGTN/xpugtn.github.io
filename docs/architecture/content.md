# Content

The four Nuxt Content collections, their fields, and the rules around dates, covers and speaker slugs. Defined in `content.config.ts`.

## Collections

| Collection | Type | Source | URL |
|---|---|---|---|
| `events` | page | `content/events/*.md` | `/eventi/<file name>` (source prefix `/eventi`) |
| `speakers` | data | `content/speakers/*.yml` | none: shown on `/speaker` |
| `hosts` | data | `content/hosts/*.yml` | none: logos shown in `LandingHosts` |
| `organizers` | data | `content/organizers/*.yml` | none: shown in `LandingOrganizers`, inside the community section |

## Event fields

| Field | Type | Notes |
|---|---|---|
| `date` | ISO timestamp string | Start, in UTC. Required |
| `endDate` | ISO timestamp string | Optional. Without it calendars get two hours |
| `format` | `talk` or `coding-dojo` | Required. Picks badge color and icon (`app/utils/eventFormatStyles.ts`) |
| `speakers` | string[] | Speaker file names without extension. Required, may be empty |
| `location.name`, `location.address` | string | Optional. Absent when no source names the venue |
| `luma.url`, `luma.eventId` | url, string | Optional. Absent before autumn 2025 |
| `recap.slides`, `recap.recording`, `recap.photos` | url | Optional post-event materials. `EventMaterials` lists the ones present (`eventMaterials`, fixed order), nothing if none |
| `cover` | string | Optional path under `public/` |

`title`, `description` and the body come from the Markdown file. Valibot validates the frontmatter at build time.

## Speaker fields

`name` (required), `role`, `bio`, `photo` (path under `public/images/speakers/`), `links` (URL by network). Only `linkedin`, `github` and `website` have an icon in `SpeakerCard.vue`. Without `photo`, `UAvatar` shows the initials.

## Organizer fields

`name` (required), `speaker` (speaker file name without extension, when the organizer also spoke: the name then links to `/speaker#<slug>`), `photo` (path under `public/`). Ordered by surname in `LandingOrganizers` (`sortOrganizersBySurname`), each a vertical `UUser` with a 96px avatar. Without `photo`, the avatar shows the initials.

## Host fields

`name` (required, same text as the events' `location.name`: it is the join key), `logo` (path under `public/`), `lightThemeLogo` (a dark version of a white logo, shown in the light theme while `logo` shows in the dark one; the swap is CSS only, through `dark:`), `url` (the logo links to it), `label` (the caption under the logo when the name is too long, with a line break where it splits; default the name). The host list and its order come from the events (`groupEventHosts`: most events first, then most recent); `joinHostDetails` adds the YAML data. `LandingHosts` shows logos only, no cards. Each logo has the host's label as a caption below it. A host without a YAML file or without `logo` shows the location icon in its place, with the same caption.

## Speaker slug

The slug is the speaker file name without extension. `stem` is `speakers/<slug>`; `speakerSlug` (`app/utils/speakers.ts`) strips the folder. Events list slugs in `speakers`, `EventSpeakers` queries `stem IN speakers/<slug>`, and the speaker card has `id="<slug>"` so `/speaker#<slug>` scrolls to it. `groupEventsBySpeaker` returns each speaker's events, oldest first.

## Dates

Nuxt Content stores a date-time in UTC without a zone (`2026-12-10 17:45:00`). `app/utils/eventDate.ts` parses it as UTC and formats it in Europe/Rome with `date-fns` and `@date-fns/tz`: `formatEventDay` ("10 dicembre 2026", no weekday), `formatEventTime`, `formatEventYear`, `groupEventsByYear`, `isUpcomingEvent`. `EventCard` decides "upcoming" only after mount, because the static page cannot know the visitor's now.

## Covers

`eventCover` returns the cover or `/logo.svg`. Nuxt Content stores a missing optional field as `null`, so the function takes `string | null | undefined`. The logo fallback is shown whole (`object-contain p-4`, `FALLBACK_COVER_CLASS`). `eventCoverTransitionName` builds the view transition name shared by the card and the detail page. Covers are square (`aspect-square`, `object-cover`).

## Calendar and maps

`app/utils/eventCalendar.ts` builds the Google Calendar link, a one-event `.ics` file and the Google Maps search link from `date`, `endDate`, `location` and the event URL.

## Filters

`filterEvents` (`app/utils/eventFilters.ts`) matches a search over title, description and speaker names (case and accent insensitive) and a format (`all`, `talk`, `coding-dojo`).

## Luma checkout

`EventRegisterButton` renders the Luma link as a `UButton`. For an upcoming event (decided after mount) it adds `data-luma-action="checkout"` and `data-luma-event-id`, and loads `https://embed.lu.ma/checkout-button.js` with `useHead` (`@nuxt/scripts` is not installed), then calls `window.luma.initCheckout()` (documented for dynamically rendered buttons). Without JS, and for past events, it is a plain link to the Luma page. The `luma-checkout--button` class is not added, so the theme styles stay. Docs: https://help.luma.com/p/embed-luma-on-your-website, https://github.com/luma-team/examples.
