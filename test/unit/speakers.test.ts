import {
  describe,
  expect,
  it
} from 'vitest'
import {
  groupEventsBySpeaker,
  sortSpeakersBySlugs,
  speakerSlug
} from '~/utils/speakers'

describe('speakerSlug', () => {
  it('drops the speakers folder', () => {
    expect(speakerSlug('speakers/gianni-bombelli')).toBe('gianni-bombelli')
  })
})

describe('sortSpeakersBySlugs', () => {
  it('follows the order of the slugs', () => {
    const speakers = [
      { stem: 'speakers/ada' },
      { stem: 'speakers/bob' }
    ]
    const sorted = sortSpeakersBySlugs(speakers, ['bob', 'ada'])
    expect(sorted.map(speaker => speaker.stem)).toEqual(['speakers/bob', 'speakers/ada'])
  })
})

describe('groupEventsBySpeaker', () => {
  const events = [
    {
      date: '2025-03-01',
      speakers: ['ada', 'bob']
    },
    {
      date: '2024-01-01',
      speakers: ['ada']
    }
  ]

  it('groups the events of each speaker, oldest first', () => {
    const grouped = groupEventsBySpeaker(events)
    expect(grouped.get('ada')?.map(event => event.date)).toEqual(['2024-01-01', '2025-03-01'])
    expect(grouped.get('bob')).toHaveLength(1)
  })

  it('has no entry for a speaker without events', () => {
    expect(groupEventsBySpeaker(events).has('eve')).toBe(false)
  })
})
