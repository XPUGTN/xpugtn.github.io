import {
  afterEach, describe, expect, it, vi
} from 'vitest'
import { isWinter } from '~/utils/winter'

const january = new Date('2026-01-15T12:00:00Z')
const july = new Date('2026-07-15T12:00:00Z')

describe('isWinter', () => {
  afterEach(() => {
    vi.unstubAllEnvs()
  })

  it('is winter in January north of the equator', () => {
    vi.stubEnv('TZ', 'Europe/Rome')

    expect(isWinter(undefined, january)).toBe(true)
    expect(isWinter(undefined, july)).toBe(false)
  })

  it('is winter in July south of the equator', () => {
    vi.stubEnv('TZ', 'Australia/Sydney')

    expect(isWinter(undefined, july)).toBe(true)
    expect(isWinter(undefined, january)).toBe(false)
  })

  it('is never winter without daylight saving time', () => {
    vi.stubEnv('TZ', 'UTC')

    expect(isWinter(undefined, january)).toBe(false)
  })

  it('follows the query parameter over the date', () => {
    expect(isWinter('0', january)).toBe(false)
    expect(isWinter('false', january)).toBe(false)
    expect(isWinter('1', july)).toBe(true)
    // `?winter` with no value
    expect(isWinter(null, july)).toBe(true)
  })
})
