const LEAN_DEGREES = 12

/**
 * The tilt that brings the corner under the pointer up like a card's, for a pointer at
 * (x, y) over a box: rotations around the horizontal and vertical axis, in degrees.
 */
export function pointerLeanAngles(
  pointer: { x: number, y: number },
  box: { left: number, top: number, width: number, height: number }
): { aroundHorizontal: number, aroundVertical: number } {
  // A box with no size (not laid out yet) has no meaningful lean
  if (box.width <= 0 || box.height <= 0) {
    return { aroundHorizontal: 0, aroundVertical: 0 }
  }
  const across = (pointer.x - box.left) / box.width - 0.5
  const down = (pointer.y - box.top) / box.height - 0.5
  return {
    aroundHorizontal: down * 2 * LEAN_DEGREES,
    aroundVertical: across * -2 * LEAN_DEGREES
  }
}
