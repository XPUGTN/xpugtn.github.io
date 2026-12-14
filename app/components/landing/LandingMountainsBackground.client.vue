<script setup lang="ts">
import {
  createRenderer
} from '~/components/landing/mountains/renderer'
import type {
  Palette, Renderer
} from '~/components/landing/mountains/renderer'
import {
  parseCssColor
} from '~/utils/cssColor'
import type {
  ColorChannels
} from '~/utils/cssColor'
import {
  isWinter
} from '~/utils/winter'

const {
  logo
} = defineProps<{
  /** The element the mountains are traced behind (the hero logo) */
  logo: HTMLElement | null
}>()

const route = useRoute()
const canvas = useTemplateRef<HTMLCanvasElement>('canvas')

const isAvailable = ref(true)
const isPainted = ref(false)

let renderer: Renderer | undefined

// Computed styles can be in a colour space the parser skips: let the browser convert them
function convertWithCanvas(value: string): ColorChannels {
  const context = document.createElement('canvas').getContext('2d', { willReadFrequently: true })
  if (!context) {
    return [0, 0, 0]
  }
  context.fillStyle = value
  context.fillRect(0, 0, 1, 1)
  const pixel = context.getImageData(0, 0, 1, 1).data
  return [pixel[0]! / 255, pixel[1]! / 255, pixel[2]! / 255]
}

// Read on the hero, which is always dark: its Nuxt UI variables are the dark ones in both modes
function readColor(hero: HTMLElement, name: string): ColorChannels {
  const value = getComputedStyle(hero).getPropertyValue(name)
  return parseCssColor(value) ?? convertWithCanvas(value)
}

function readPalette(hero: HTMLElement): Palette {
  return {
    ground: readColor(hero, '--color-hero'),
    mint: readColor(hero, '--color-teal-400'),
    mintPale: readColor(hero, '--color-teal-200'),
    snow: readColor(hero, '--color-peak-snow'),
    glint: readColor(hero, '--color-peak-orange'),
    coral: readColor(hero, '--color-peak-coral'),
    ink: readColor(hero, '--color-teal-700')
  }
}

function stop() {
  renderer?.dispose()
  renderer = undefined
}

function start(element: HTMLCanvasElement, logoElement: HTMLElement) {
  const hero = element.parentElement
  if (renderer || !hero || !window.WebGL2RenderingContext) {
    isAvailable.value = !!window.WebGL2RenderingContext
    return
  }
  renderer = createRenderer(
    element,
    logoElement,
    logoElement,
    hero,
    readPalette(hero),
    // The hero is dark in both color modes
    false
  )
  renderer.setWinter(isWinter(route.query.winter))
  renderer.onFirstFrame = () => {
    isPainted.value = true
  }
  renderer.onLost = () => {
    isAvailable.value = false
  }
  // No WebGL2 or a software rasteriser: render nothing, the hero still works
  renderer.ready.catch(() => {
    isAvailable.value = false
  })
}

watch(
  [canvas, () => logo],
  ([element, logoElement]) => {
    if (element && logoElement) {
      start(element, logoElement)
    }
  },
  { immediate: true, flush: 'post' }
)

// A prerendered page hydrates without its query, which Nuxt restores only afterwards
watch(
  () => route.query.winter,
  (winter) => {
    renderer?.setWinter(isWinter(winter))
  }
)

useIntersectionObserver(canvas, ([entry]) => {
  renderer?.setPaused(!entry?.isIntersecting)
})

onBeforeUnmount(stop)
</script>

<template>
  <!-- The hero is as tall as the screen, so the canvas keeps the screen's proportions: the shader
    sizes the peaks as a fraction of the canvas height -->
  <canvas
    v-if="isAvailable"
    ref="canvas"
    aria-hidden="true"
    class="pointer-events-none absolute inset-0 -z-10 size-full transition-opacity duration-500
      mask-b-from-80%"
    :class="isPainted ? 'opacity-100' : 'opacity-0'"
  />
</template>
