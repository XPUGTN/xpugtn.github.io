// Ported from another project (app/composables/site/usePointerLean.ts); the angles moved to a pure util
import type { Ref } from 'vue'
import { pointerLeanAngles } from '~/utils/pointerLean'

/**
 * Leans an element towards the pointer, so that the corner under it comes up like a card's: it
 * sets `--lean-x` and `--lean-y` for the element's own transform. VueUse's useParallax and
 * useMouseInElement are not used: each one listens to the whole window, which for a grid of
 * cards means one update per card for every move, and useParallax follows the phone's
 * gyroscope.
 */
export function usePointerLean(element: Ref<HTMLElement | null | undefined>) {
  const reducedMotion = usePreferredReducedMotion()

  useEventListener(element, 'pointermove', (event: PointerEvent) => {
    const target = element.value
    if (!target || reducedMotion.value === 'reduce') return
    const angles = pointerLeanAngles(
      { x: event.clientX, y: event.clientY },
      target.getBoundingClientRect()
    )
    target.style.setProperty('--lean-x', `${angles.aroundHorizontal}deg`)
    target.style.setProperty('--lean-y', `${angles.aroundVertical}deg`)
  })

  useEventListener(element, 'pointerleave', () => {
    element.value?.style.removeProperty('--lean-x')
    element.value?.style.removeProperty('--lean-y')
  })
}
