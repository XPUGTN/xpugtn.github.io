import { describe, expect, it } from 'vitest'
import {
  formatEventDay,
  formatEventTime,
  formatEventTimestamp,
  formatEventYear,
  groupEventsByYear,
  isUpcomingEvent,
  hasEventEnded
} from '~/utils/eventDate'

describe('formatEventDay', () => {
  it('writes the Italian long date in Trento', () => {
    expect(formatEventDay('2026-12-10T17:45:00.000Z')).toBe('10 dicembre 2026')
  })

  it('uses the Trento day when UTC is still on the previous one', () => {
    expect(formatEventDay('2026-12-09T23:30:00.000Z')).toBe('10 dicembre 2026')
  })
})

describe('formatEventTime', () => {
  it('converts to winter time', () => {
    expect(formatEventTime('2026-12-10T17:45:00.000Z')).toBe('18:45')
  })

  it('reads the zoneless date-time Nuxt Content stores as UTC', () => {
    expect(formatEventTime('2026-12-10 17:45:00')).toBe('18:45')
  })

  it('converts to summer time', () => {
    expect(formatEventTime('2026-09-30T16:45:00.000Z')).toBe('18:45')
  })
})

describe('formatEventTimestamp', () => {
  it('turns the zoneless date-time Nuxt Content stores into UTC ISO', () => {
    expect(formatEventTimestamp('2026-12-10 17:45:00')).toBe('2026-12-10T17:45:00.000Z')
  })
})

describe('hasEventEnded', () => {
  const event = {
    date: '2026-12-10 17:45:00',
    endDate: '2026-12-10 20:00:00'
  }

  it('is still open while the event runs', () => {
    expect(hasEventEnded(event, new Date('2026-12-10T19:00:00Z'))).toBe(false)
  })

  it('has ended after the end', () => {
    expect(hasEventEnded(event, new Date('2026-12-10T20:00:01Z'))).toBe(true)
  })

  it('goes by the start without an end', () => {
    const started = { date: event.date, endDate: null }
    expect(hasEventEnded(started, new Date('2026-12-10T19:00:00Z'))).toBe(true)
  })
})

describe('isUpcomingEvent', () => {
  const now = new Date('2026-12-10T17:00:00.000Z')

  it('is upcoming when it starts later', () => {
    expect(isUpcomingEvent('2026-12-10 17:45:00', now)).toBe(true)
  })

  it('is past once it has started', () => {
    expect(isUpcomingEvent('2026-12-10 16:45:00', now)).toBe(false)
  })
})

describe('formatEventYear', () => {
  it('uses the Trento year on New Year\'s Eve night', () => {
    expect(formatEventYear('2025-12-31T23:30:00.000Z')).toBe('2026')
  })
})

describe('groupEventsByYear', () => {
  it('groups consecutive events of the same year', () => {
    const events = [
      { date: '2026-12-10T17:45:00.000Z' },
      { date: '2026-01-14T17:45:00.000Z' },
      { date: '2025-12-03T17:45:00.000Z' }
    ]
    expect(groupEventsByYear(events)).toEqual([
      { year: '2026', events: [events[0], events[1]] },
      { year: '2025', events: [events[2]] }
    ])
  })

  it('returns no group for no events', () => {
    expect(groupEventsByYear([])).toEqual([])
  })
})
