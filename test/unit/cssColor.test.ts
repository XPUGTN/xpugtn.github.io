import { describe, expect, it } from 'vitest'
import { parseCssColor } from '~/utils/cssColor'

describe('parseCssColor', () => {
  it('parses six-digit hex', () => {
    expect(parseCssColor('#68BEBD')).toEqual([0x68 / 255, 0xbe / 255, 0xbd / 255])
  })

  it('parses short hex and ignores the alpha digits', () => {
    expect(parseCssColor('#fff')).toEqual([1, 1, 1])
    expect(parseCssColor('#0008')).toEqual([0, 0, 0])
    expect(parseCssColor('#ff000080')).toEqual([1, 0, 0])
  })

  it('parses rgb() in comma and space syntax, with the computed padding', () => {
    expect(parseCssColor(' rgb(255, 0, 51)')).toEqual([1, 0, 0.2])
    expect(parseCssColor('rgb(0 255 0 / 50%)')).toEqual([0, 1, 0])
    expect(parseCssColor('rgba(0, 0, 255, 0.5)')).toEqual([0, 0, 1])
    expect(parseCssColor('rgb(100%, 0%, 0%)')).toEqual([1, 0, 0])
  })

  it('returns undefined for anything else', () => {
    expect(parseCssColor('')).toBeUndefined()
    expect(parseCssColor('oklch(70% 0.1 200)')).toBeUndefined()
    expect(parseCssColor('#12')).toBeUndefined()
    expect(parseCssColor('rgb(1, 2)')).toBeUndefined()
  })
})
