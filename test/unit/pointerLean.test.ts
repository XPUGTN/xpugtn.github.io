import { describe, expect, it } from 'vitest'
import { pointerLeanAngles } from '~/utils/pointerLean'

const box = {
  left: 100,
  top: 200,
  width: 200,
  height: 100
}

describe('pointerLeanAngles', () => {
  it('stays flat with the pointer at the centre', () => {
    expect(pointerLeanAngles({ x: 200, y: 250 }, box)).toEqual({
      aroundHorizontal: 0,
      aroundVertical: -0
    })
  })

  it('brings the top left corner up by 12 degrees on each axis', () => {
    expect(pointerLeanAngles({ x: 100, y: 200 }, box)).toEqual({
      aroundHorizontal: -12,
      aroundVertical: 12
    })
  })

  it('leans the other way at the bottom right corner', () => {
    expect(pointerLeanAngles({ x: 300, y: 300 }, box)).toEqual({
      aroundHorizontal: 12,
      aroundVertical: -12
    })
  })
})
