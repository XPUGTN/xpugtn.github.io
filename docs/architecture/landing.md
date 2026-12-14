# Landing

The home page and its hero, a full-screen dark band with particle mountains behind the logo, title and links. Files are in `app/components/landing/`.

## Parts

| File | Role |
|---|---|
| `LandingHero.vue` | `UPageHero` with the logo, title, Luma and Telegram links, the canvas and the halo |
| `LandingLatestEvents.vue` | The four latest events, from the `events` collection |
| `LandingHosts.vue` | The logos of the venues, see `content.md` |
| `LandingCommunity.vue` | Cards linking to Telegram, Luma and the repository |
| `LandingMountainsBackground.client.vue` | Client-only canvas; reads the palette, starts and stops the renderer |
| `mountains/renderer.ts` | WebGL2 setup, frame loop, pointer and click effects |
| `mountains/mountains.vert.glsl`, `mountains.frag.glsl` | The shaders |

## Source

The renderer and shaders are ported from nuxt/nuxt `packages/ui-templates/templates/loading/shader` (MIT). Only the glue differs: the palette comes from CSS tokens (the original hardcodes it) and the logo is the hero logo.

## Hero

- Always dark: the `dark` class on `UPageHero` and the ground `--color-hero` (black), in both color modes.
- As tall as the screen (`min-h-[calc(100svh-var(--ui-header-height))]`). The shader sizes the peaks as a fraction of the canvas height, so a short hero flattened them.
- The canvas is `aria-hidden`, ignores the pointer, fades in on the first frame and is masked towards the bottom.

## Palette

`readPalette` reads these tokens from the hero element's computed style, converted to 0..1 channels (`app/utils/cssColor.ts`, with a canvas fallback for color spaces the parser skips):

| Palette key | Token |
|---|---|
| `ground` | `--color-hero` |
| `mint` | `--color-teal-400` |
| `mintPale` | `--color-teal-200` |
| `snow` | `--color-peak-snow` |
| `glint` | `--color-peak-orange` (also the top of the alpenglow) |
| `coral` | `--color-peak-coral` |
| `ink` | `--color-teal-700` (light mode only; unused, the hero is always dark) |

The alpenglow is our own change to the ported shader: the slopes turn from teal to coral and orange with height, and in winter only the tips are white.

## Halo

A radial gradient (`.hero-halo`) of `--color-hero` over the text area dims the particles there. The title and subtitle also carry a text shadow in the same color.

## Behaviour

- Winter (November to January in the northern hemisphere, from the timezone offsets) adds snow caps and falling flakes. `?winter` and `?winter=0` force it. The season is decided by `app/utils/winter.ts`, with the parameter read from `useRoute()`: `window.location` has no query while a prerendered page hydrates.
- Drawing is capped at 30 fps and paused when the canvas leaves the viewport.
- Without WebGL2, on a software rasteriser, or after a lost context, the canvas is removed and the hero shows only its text.
- Clicking the logo sends shockwaves through the particles; the pointer stirs them.

## Section grounds

Every other section below the hero sits on `bg-band` (`--color-band` in `main.css`, a token per color mode): next talk and hosts, light orange in the light theme, a warm dark in the dark one. Latest events stays on the page ground.

Each section title has the logo's peaks above it (`app/components/LogoPeaks.vue`, also on the page headers).
