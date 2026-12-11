import type { TalkProposal } from '#shared/schemas/talkProposal'

const FORMAT_LABELS = {
  'talk': 'Talk',
  'coding-dojo': 'Coding dojo'
} as const

/** Where proposals go: an example address until the group picks one */
export const TALK_PROPOSAL_EMAIL = 'proposte@example.com'

/** The proposal as an Italian plain-text message, one field per line */
export function buildTalkProposalMessage(proposal: TalkProposal) {
  const subject = `Proposta di ${FORMAT_LABELS[proposal.format].toLowerCase()}: ${proposal.title}`
  const body = [
    `Nome: ${proposal.name}`,
    `Email: ${proposal.email}`,
    `Formato: ${FORMAT_LABELS[proposal.format]}`,
    `Titolo: ${proposal.title}`,
    `Abstract: ${proposal.abstract}`,
    `Bio: ${proposal.bio || '-'}`,
    `Note: ${proposal.notes || '-'}`
  ].join('\n')

  return {
    subject,
    body
  }
}

/**
 * A mailto link with the proposal already written: the site is static, so the visitor's own
 * mail client sends it
 */
export function talkProposalMailtoUrl(proposal: TalkProposal): string {
  const message = buildTalkProposalMessage(proposal)
  // encodeURIComponent, not URLSearchParams: mail clients show a "+" for each space
  return `mailto:${TALK_PROPOSAL_EMAIL}?subject=${encodeURIComponent(message.subject)}`
    + `&body=${encodeURIComponent(message.body)}`
}
