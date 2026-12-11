import {
  describe,
  expect,
  it
} from 'vitest'
import { eventStructuredData } from '~/utils/eventStructuredData'

const SITE_URL = 'https://xpugtn.github.io'

const event = {
  title: 'LLM@localhost',
  description: 'A talk',
  date: '2026-12-10 17:45:00',
  endDate: '2026-12-10 20:00:00',
  location: {
    name: 'Spazio Contentissimo',
    address: 'Via Piave, 7, Trento'
  },
  cover: '/images/events/llm.png'
}

describe('eventStructuredData', () => {
  it('describes the event with UTC dates, its venue and an absolute cover', () => {
    expect(eventStructuredData(event, SITE_URL)).toMatchObject({
      name: 'LLM@localhost',
      startDate: '2026-12-10T17:45:00.000Z',
      endDate: '2026-12-10T20:00:00.000Z',
      location: {
        name: 'Spazio Contentissimo',
        address: 'Via Piave, 7, Trento'
      },
      image: 'https://xpugtn.github.io/images/events/llm.png'
    })
  })

  it('falls back to the site image and omits a missing end', () => {
    const data = eventStructuredData({
      ...event,
      endDate: null,
      cover: null
    }, SITE_URL)

    expect(data?.endDate).toBeUndefined()
    expect(data?.image).toBe('https://xpugtn.github.io/images/og-default.png')
  })

  it('uses the address when the venue has no name', () => {
    const data = eventStructuredData({
      ...event,
      location: { address: 'Via Piave, 7, Trento' }
    }, SITE_URL)

    expect(data?.location.name).toBe('Via Piave, 7, Trento')
  })

  it('returns null without a venue', () => {
    expect(eventStructuredData({
      ...event,
      location: null
    }, SITE_URL)).toBeNull()
  })
})
