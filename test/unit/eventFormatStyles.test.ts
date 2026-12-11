import {
  describe,
  expect,
  it
} from 'vitest'
import { EVENT_FORMAT_VALUES } from '#shared/constants/eventFormats'
import { EVENT_FORMAT_STYLES } from '~/utils/eventFormatStyles'
import { TALK_PROPOSAL_FORMATS } from '#shared/schemas/talkProposal'

describe('event formats', () => {
  it('has a style for every format', () => {
    expect(Object.keys(EVENT_FORMAT_STYLES).sort()).toEqual([...EVENT_FORMAT_VALUES].sort())
  })

  it('offers the same formats in the proposal form', () => {
    expect([...TALK_PROPOSAL_FORMATS]).toEqual([...EVENT_FORMAT_VALUES])
  })
})
