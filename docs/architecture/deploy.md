# Deploy

How the site is checked, built and published. The workflow is `.github/workflows/ci.yml`.

## Triggers

Every push and manual runs (`workflow_dispatch`). A push that only changes `docs/**` or root `*.md` files runs nothing. Concurrency is per ref; a newer push cancels a superseded run on a branch, never on `main`. The repository works on `main` only: no branch or pull-request runs, so `generate` is exercised by the same `main` push that deploys.

## Jobs

| Job | Runs when | Steps |
|---|---|---|
| `ci` | every push | install, `check:i18n`, `fallow:dead-code`, lint (cached `.eslintcache`), typecheck, test |
| `build` | push to `main` or manual run | install, `pnpm run generate`, upload `.output/public` as the Pages artifact |
| `deploy` | after `ci` and `build` | `actions/deploy-pages`, environment `github-pages` |

`ci` and `build` run in parallel; `deploy` needs both. Its own concurrency group `deploy` never cancels a running deploy. Runner is `ubuntu-26.04`.

## Node and pnpm

Node comes from `volta.node` in `package.json` (26.13.0), read with `jq`, so CI matches local work. The Node tool-cache folder is cached to skip a slow download. pnpm is set up by `pnpm/action-setup`, from `packageManager`.

## GitHub Pages

- One-time, by a repository admin: *Settings, Pages, Build and deployment, Source* set to **GitHub Actions**.
- No secrets. The `deploy` job has `pages: write` and `id-token: write`; the rest of the workflow has `contents: read`.
- The repository is `xpugtn.github.io`, so the site is at the root of `https://xpugtn.github.io`.

## Build facts

- `nuxt generate` prerenders `/` and follows links (`crawlLinks`). A page nothing links to is not generated.
- Pages are `name.html`, see `routes.md`.
- The version badge in the footer reads the git commit hash, date and count at build time (`nuxt.config.ts`); `gitCommitCount` runs `git fetch --unshallow` first and is empty if the history stays incomplete.
