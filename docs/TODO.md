# TODO

Loose observations and open questions.

- Copy Luma's look: an idea from the owner, not discussed yet. Ask what exactly to copy (cards, event page layout, colours) before starting.
- "From Code to Cloud" (2026-11-05): the date and time are inferred, and it has no speaker. Check it against Luma or the group.
- Venue at Via Piave 7: events use two names, "Spazio Giovani" (1 event) and "Spazio Contentissimo" (2 events). Confirm the right one.
- Verify on the live site that URLs without a trailing slash (`/eventi`, `/speaker`, `/eventi/<slug>`) return 200 and not 404. Each page also has a folder with its `_payload.json`, which may collide with `name.html`. If it fails, decide on payload extraction or go back to `autoSubfolderIndex: true`.
- Speaker photos: LinkedIn needs a login to read them. Either ask the speakers or have someone logged in collect them.
- 13 speakers have no bio.
- The three events without a cover (Trunk Based Development, Artifacts evolution, From Code to Cloud) show the logo.
- Leftover from the template: `pnpm-workspace.yaml` still allows the `workerd` build (Cloudflare Wrangler). Check whether it can go.
