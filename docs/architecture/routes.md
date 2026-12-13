# Routes

The pages, the header navigation, the view transitions and the URL shape. Italian paths, no locale prefix.

## Pages

| Path | File | Content |
|---|---|---|
| `/` | `app/pages/index.vue` | Hero, the four latest events, hosts, community |
| `/eventi` | `app/pages/eventi/index.vue` | Every event, grouped by year, with search and format filter |
| `/eventi/<slug>` | `app/pages/eventi/[slug].vue` | Event: meta, description, cover, speakers, materials, Luma button. 404 if not found |
| `/speaker` | `app/pages/speaker.vue` | A card per speaker, with their talks |
| any other | `app/error.vue` | Translated 404 or generic error, `noindex` |

The layout (`app/layouts/default.vue`) wraps every page: header, the talk proposal section (`#proponi-un-talk`), footer.

## Header navigation

| Item | Target |
|---|---|
| Eventi | `/eventi` (active on every `/eventi...` path) |
| Speaker | `/speaker` |
| Proponi un talk | `#proponi-un-talk`, on the current page; never shown as active |

The logo links to `/`. On the right: a Telegram button and the color mode switch (`ColorModeSwitch`, with the circle of `useThemeTransition`). On small screens the same items go in `AppHeaderMobileMenu`, large rows in a slideover from the top (ported from another project); the menu closes before it navigates.

## View transitions

`experimental.viewTransition` is on. An event cover has a view transition name (`event-cover-<slug>`, class `event-cover`) on both the card and the detail page, so it grows from one to the other; `main.css` sets the duration, easing and rounded corners.

While the theme switch runs, `<html data-theme-transition>` is set. `main.css` then disables the cross-fade of `root` and clears the cover transition names, so the covers stay in the page and the circle is the only animation. On phones the switch has no animation.

## Trailing slash

`nitro.prerender.autoSubfolderIndex: false` generates `eventi.html`, not `eventi/index.html`, so GitHub Pages answers `/eventi` directly. Pages are found by crawling links from `/` (`crawlLinks`). Verified live on 2026-12-11: `/eventi`, `/speaker` and the event pages return 200 although each page also has a folder with its `_payload.json`; client-side navigation loads those payloads. `/eventi/` (with the slash) returns 404, and no link uses it.

## SEO

`site.url` is `https://xpugtn.github.io`, used by the sitemap, robots and canonical links. Generated OG images are off (`ogImage: false`): the link preview is `public/images/og-default.png` (1200x630), and an event's cover on its page (`shareImageUrl`).

An event page with a venue also declares a schema.org `Event` (`eventStructuredData`), for search results with date and place.
