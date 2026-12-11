# Documentation index

Where to find what in the XPUG Trento site docs, and what to read for each task.

| Doc | What it covers |
|---|---|
| `AGENTS.md` | Conventions for AI agents working in the repo |
| `PROGRESS.md` | Curated history and architecture decisions (ADRs) |
| `CHANGELOG.md` | Raw commit trail, newest first |
| `BACKLOG.md` | Committed, ranked work items (P1-P3, effort) |
| `TODO.md` | Loose observations and open questions |
| `architecture/content.md` | Collections, schemas, fields, dates, covers, speaker slugs |
| `architecture/landing.md` | Hero, particle mountains, shaders, palette, halo |
| `architecture/routes.md` | Pages, header navigation, view transitions, trailing slash |
| `architecture/talk-proposals.md` | Proposal schema and the `mailto:` flow |
| `architecture/deploy.md` | CI jobs and GitHub Pages |
| `architecture/testing.md` | The unit tests and how they run |
| `architecture/shared-files.md` | Versioned files shared with other projects |
| `audits/` | Dated point-in-time reports (`YYYY-MM-DD-name.md`), none yet |

## Reading order

1. `AGENTS.md`
2. `PROGRESS.md`
3. The `architecture/` doc of the area you touch

## By task

| Task | Read |
|---|---|
| Add or fix an event or a speaker | `architecture/content.md`, then the "Adding and updating content" section of the root `README.md` |
| Change the home hero or the mountains | `architecture/landing.md` |
| Add a page or a navigation link | `architecture/routes.md` |
| Change the talk proposal form | `architecture/talk-proposals.md` |
| Fix a failing deploy | `architecture/deploy.md` |
| Add a test | `architecture/testing.md` |
| Change a shared file | `architecture/shared-files.md` |
| Pick the next piece of work | `BACKLOG.md`, then `TODO.md` |
