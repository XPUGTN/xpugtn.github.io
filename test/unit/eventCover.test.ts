import { describe, expect, it } from 'vitest'
import {
  eventCover,
  eventCoverTransitionName,
  hasFallbackCover
} from '~/utils/eventCover'

describe('eventCover', () => {
  it('keeps the event cover', () => {
    expect(eventCover('/images/events/kata.png')).toBe('/images/events/kata.png')
  })

  it('falls back to the logo', () => {
    expect(eventCover(undefined)).toBe('/logo.svg')
  })

  it('falls back to the logo for the null Nuxt Content stores', () => {
    expect(eventCover(null)).toBe('/logo.svg')
  })
})

describe('hasFallbackCover', () => {
  it('is true without a cover, null included', () => {
    expect(hasFallbackCover(undefined)).toBe(true)
    expect(hasFallbackCover(null)).toBe(true)
  })

  it('is false with a cover', () => {
    expect(hasFallbackCover('/images/events/kata.png')).toBe(false)
  })
})

describe('eventCoverTransitionName', () => {
  it('keeps only the last path segment', () => {
    expect(eventCoverTransitionName('/eventi/2026-12-10-llm-at-localhost')).toBe('event-cover-2026-12-10-llm-at-localhost')
  })
})
