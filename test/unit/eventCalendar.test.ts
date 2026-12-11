import {
  describe,
  expect,
  it
} from 'vitest'
import {
  type CalendarEvent,
  eventIcsContent,
  formatEventLocation,
  googleCalendarUrl,
  googleMapsUrl
} from '~/utils/eventCalendar'

const event: CalendarEvent = {
  title: 'LLM at localhost',
  description: 'Modelli in locale; senza cloud, davvero',
  date: '2026-12-10 17:45:00',
  location: {
    name: 'Zupit',
    address: 'Via Torre Verde, 27, 38122 Trento TN'
  },
  url: 'https://xpugtn.github.io/eventi/2026-12-10-llm-at-localhost'
}

describe('formatEventLocation', () => {
  it('joins the name and the address', () => {
    expect(formatEventLocation(event.location)).toBe('Zupit, Via Torre Verde, 27, 38122 Trento TN')
  })

  it('is undefined without a location', () => {
    expect(formatEventLocation(undefined)).toBeUndefined()
  })
})

describe('googleCalendarUrl', () => {
  it('gives two hours to an event without an end', () => {
    const url = new URL(googleCalendarUrl(event))
    expect(url.searchParams.get('dates')).toBe('20261210T174500Z/20261210T194500Z')
    expect(url.searchParams.get('text')).toBe('LLM at localhost')
    expect(url.searchParams.get('location')).toBe('Zupit, Via Torre Verde, 27, 38122 Trento TN')
  })

  it('uses the end when there is one', () => {
    const url = new URL(googleCalendarUrl({
      ...event,
      endDate: '2026-12-10 20:30:00'
    }))
    expect(url.searchParams.get('dates')).toBe('20261210T174500Z/20261210T203000Z')
  })
})

describe('eventIcsContent', () => {
  const content = eventIcsContent(event, new Date('2026-12-01T10:00:00.000Z'))

  it('writes the times in UTC with CRLF lines', () => {
    expect(content).toContain('DTSTART:20261210T174500Z\r\n')
    expect(content).toContain('DTEND:20261210T194500Z\r\n')
    expect(content).toContain('DTSTAMP:20261201T100000Z\r\n')
  })

  it('escapes commas, semicolons and newlines', () => {
    expect(content).toContain('LOCATION:Zupit\\, Via Torre Verde\\, 27\\, 38122 Trento TN')
    expect(content).toContain('DESCRIPTION:Modelli in locale\\; senza cloud\\, davvero\\n\\nhttps://')
  })
})

describe('eventIcsContent escaping and optional fields', () => {
  const now = new Date('2026-12-01T10:00:00.000Z')

  it('escapes backslashes, semicolons, commas and newlines', () => {
    const content = eventIcsContent({
      ...event,
      title: 'a\\b;c,d\ne'
    }, now)
    expect(content).toContain('SUMMARY:a\\\\b\\;c\\,d\\ne\r\n')
  })

  it('omits the location and the description text when they are null', () => {
    const content = eventIcsContent({
      ...event,
      description: null,
      endDate: null,
      location: null
    }, now)
    expect(content).not.toContain('LOCATION:')
    expect(content).toContain('DTEND:20261210T194500Z')
    expect(content).toContain('DESCRIPTION:https://')
  })

  it('treats null location parts as missing', () => {
    expect(formatEventLocation({
      name: null,
      address: 'Via Torre Verde'
    })).toBe('Via Torre Verde')
    expect(formatEventLocation(null)).toBeUndefined()
    expect(googleMapsUrl(null)).toBeUndefined()
  })
})

describe('googleMapsUrl', () => {
  it('searches the venue', () => {
    expect(googleMapsUrl(event.location)).toBe(
      'https://www.google.com/maps/search/?api=1&query=Zupit%2C+Via+Torre+Verde%2C+27%2C+38122+Trento+TN'
    )
  })

  it('is undefined without a location', () => {
    expect(googleMapsUrl({})).toBeUndefined()
  })
})
