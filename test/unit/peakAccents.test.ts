import {
  describe, expect, it
} from 'vitest'
import {
  PEAK_ACCENTS, peakAccent
} from '~/utils/peakAccents'

describe('peakAccent', () => {
  it('cycles through the logo colors', () => {
    expect(peakAccent(1)).toBe(PEAK_ACCENTS[1])
    expect(peakAccent(PEAK_ACCENTS.length + 1)).toBe(PEAK_ACCENTS[1])
  })
})
