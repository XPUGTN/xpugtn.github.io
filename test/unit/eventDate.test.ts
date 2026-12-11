import { describe, expect, it } from 'vitest'
import {
  eventCoverTransitionName,
  formatEventDay,
  formatEventTime,
  formatEventTimestamp
} from '~/utils/eventDate'

describe('formatEventDay', () => {
  it('writes the Italian long date in Trento', () => {
    expect(formatEventDay('2026-12-10T17:45:00.000Z')).toBe('giovedì 10 dicembre 2026')
  })

  it('uses the Trento day when UTC is still on the previous one', () => {
    expect(formatEventDay('2026-12-09T23:30:00.000Z')).toBe('giovedì 10 dicembre 2026')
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

describe('eventCoverTransitionName', () => {
  it('keeps only the last path segment', () => {
    expect(eventCoverTransitionName('/eventi/2026-12-10-llm-at-localhost')).toBe('event-cover-2026-12-10-llm-at-localhost')
  })
})
