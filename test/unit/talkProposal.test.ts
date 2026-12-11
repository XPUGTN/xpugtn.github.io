import * as v from 'valibot'
import {
  describe,
  expect,
  it
} from 'vitest'
import {
  createTalkProposalSchema,
  type TalkProposal
} from '#shared/schemas/talkProposal'
import {
  buildTalkProposalMessage,
  TALK_PROPOSAL_EMAIL,
  talkProposalMailtoUrl
} from '~/utils/talkProposal'

const messages = {
  required: 'required',
  email: 'email',
  abstractTooShort: 'short'
}

const valid = {
  name: 'Ada Lovelace',
  email: 'ada@example.com',
  title: 'Il mio talk',
  format: 'talk',
  abstract: 'Un abstract abbastanza lungo da superare la soglia minima di cinquanta caratteri.',
  bio: '',
  notes: ''
}

function issueMessages(input: unknown) {
  const result = v.safeParse(createTalkProposalSchema(messages), input)
  return result.issues?.map(issue => issue.message) ?? []
}

describe('talk proposal schema', () => {
  it('accepts a complete proposal and defaults the optional fields', () => {
    const result = v.safeParse(createTalkProposalSchema(messages), {
      ...valid,
      bio: undefined,
      notes: undefined
    })
    expect(result.success).toBe(true)
    expect(result.output).toMatchObject({
      bio: '',
      notes: ''
    })
  })

  it('requires name, email and title', () => {
    const issues = issueMessages({
      ...valid,
      name: '  ',
      email: '',
      title: ''
    })
    expect(issues.filter(message => message === 'required')).toHaveLength(3)
  })

  it('rejects an invalid email', () => {
    expect(issueMessages({
      ...valid,
      email: 'nope'
    })).toEqual(['email'])
  })

  it('rejects a short abstract', () => {
    expect(issueMessages({
      ...valid,
      abstract: 'Troppo corto'
    })).toEqual(['short'])
  })

  it('rejects an unknown format', () => {
    expect(issueMessages({
      ...valid,
      format: 'workshop'
    })).toEqual(['required'])
  })
})

describe('buildTalkProposalMessage', () => {
  const proposal: TalkProposal = {
    ...valid,
    format: 'coding-dojo',
    bio: 'Sviluppatrice',
    notes: ''
  }

  it('puts the format and the title in the subject', () => {
    expect(buildTalkProposalMessage(proposal).subject)
      .toBe('Proposta di coding dojo: Il mio talk')
  })

  it('writes one field per line, with a dash for the empty ones', () => {
    expect(buildTalkProposalMessage(proposal).body.split('\n')).toEqual([
      'Nome: Ada Lovelace',
      'Email: ada@example.com',
      'Formato: Coding dojo',
      'Titolo: Il mio talk',
      `Abstract: ${valid.abstract}`,
      'Bio: Sviluppatrice',
      'Note: -'
    ])
  })
})

describe('talkProposalMailtoUrl', () => {
  it('writes the proposal into a mailto link, spaces as %20', () => {
    const url = talkProposalMailtoUrl(valid as TalkProposal)
    expect(url.startsWith(`mailto:${TALK_PROPOSAL_EMAIL}?subject=Proposta%20di%20talk%3A%20Il%20mio%20talk&body=`)).toBe(true)
    expect(decodeURIComponent(url.split('&body=')[1] ?? '')).toContain('Nome: Ada Lovelace\nEmail: ada@example.com')
  })
})
