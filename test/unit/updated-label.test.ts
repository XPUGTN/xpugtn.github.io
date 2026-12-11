// Copied from another project (app/utils/updated-label.test.ts), Italian only
import { describe, expect, it } from 'vitest'
import { formatRelativeUpdate } from '~/utils/updated-label'

describe('formatRelativeUpdate', () => {
  it('is empty when the time since is unknown', () => {
    expect(formatRelativeUpdate(null, 'it')).toBe('')
  })

  it('is empty for a very recent update, which has its own wording', () => {
    expect(formatRelativeUpdate({ unit: 'now', count: 0 }, 'it')).toBe('')
  })

  it('formats the elapsed time in Italian', () => {
    expect(formatRelativeUpdate({ unit: 'minutes', count: 5 }, 'it')).toBe('5 minuti fa')
    expect(formatRelativeUpdate({ unit: 'days', count: 1 }, 'it')).toBe('1 giorno fa')
    expect(formatRelativeUpdate({ unit: 'years', count: 2 }, 'it')).toBe('2 anni fa')
  })
})
