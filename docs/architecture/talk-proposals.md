# Talk proposals

How a visitor proposes a talk or a coding dojo without a server: the schema and the `mailto:` flow.

## Where

| File | Role |
|---|---|
| `app/components/TalkProposalSection.vue` | The section above the footer, `id="proponi-un-talk"`, with the pitch and a Telegram button |
| `app/components/TalkProposalForm.vue` | The `UForm`, and the confirmation alert |
| `shared/schemas/talkProposal.ts` | Valibot schema, formats, minimum abstract length |
| `app/utils/talkProposal.ts` | Recipient address and the `mailto:` builder |

## Schema

| Field | Rule |
|---|---|
| `name` | required text |
| `email` | required, valid email |
| `title` | required text |
| `format` | `talk` or `coding-dojo` |
| `abstract` | required, at least 50 characters (`ABSTRACT_MINIMUM_LENGTH`) |
| `bio`, `notes` | optional, default empty |

`createTalkProposalSchema` takes the error messages as arguments, so they come from `t()`.

## Flow

1. The visitor fills the form; Nuxt UI validates it against the schema.
2. On submit, `talkProposalMailtoUrl` builds `mailto:<address>?subject=...&body=...` with the fields as Italian plain text, one per line. It uses `encodeURIComponent`, not `URLSearchParams`, because mail clients would show a `+` for each space.
3. The page sets `window.location.href` to that link, which opens the mail client.
4. An alert confirms and offers "reopen" (the same link, in case the mail client did not open) and "edit" (back to the form).

Nothing is sent by the site, and nothing is stored.

## Errors

- Nuxt UI validates a field when it loses focus, then again while the visitor fixes it (an `input` event counts only after the first blur).
- Every `UFormField` keeps a line free under its control (`formField` theme in `app.config.ts`), and the message is absolutely positioned inside it: showing or hiding an error never moves the fields below. Keep the messages short, they are truncated to one line.
- On submit, `onError` focuses the first field with an error.

## Recipient

`TALK_PROPOSAL_EMAIL` is the example address `proposte@example.com` until the group picks one. Change it in `app/utils/talkProposal.ts` and its test.

## Why no form service

GitHub Pages has no server. Web3Forms and Formspree were rejected (see `PROGRESS.md`).
