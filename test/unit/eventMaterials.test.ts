import { describe, expect, it } from 'vitest'
import { eventMaterials } from '~/utils/eventMaterials'

describe('eventMaterials', () => {
  it('returns nothing without a recap', () => {
    expect(eventMaterials(null)).toEqual([])
    expect(eventMaterials(undefined)).toEqual([])
  })

  it('skips missing and null items', () => {
    expect(eventMaterials({ slides: null, photos: undefined })).toEqual([])
  })

  it('orders slides, recording, photos', () => {
    expect(eventMaterials({
      photos: 'https://p',
      recording: 'https://r',
      slides: 'https://s'
    }).map(material => material.kind)).toEqual(['slides', 'recording', 'photos'])
  })

  it('keeps the url', () => {
    expect(eventMaterials({ recording: 'https://r' })).toEqual([{ kind: 'recording', url: 'https://r' }])
  })
})
