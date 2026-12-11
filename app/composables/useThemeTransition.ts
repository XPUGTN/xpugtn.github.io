// Ported from another project (app/composables/admin/useThemeTransition.ts); the data attribute is ours
// Light and dark mode with a circle that opens from the click, where the browser can animate it
export function useThemeTransition() {
  const colorMode = useColorMode()
  const isSmallScreen = useMediaQuery('(max-width: 767px)')

  const isDark = computed({
    get: () => colorMode.value === 'dark',
    set: (value) => {
      colorMode.preference = value ? 'dark' : 'light'
    }
  })

  async function toggleTheme(event: MouseEvent) {
    const x = event.clientX
    const y = event.clientY
    const endRadius = Math.hypot(
      Math.max(x, window.innerWidth - x),
      Math.max(y, window.innerHeight - y)
    )

    // On a phone the address bar can appear mid-animation and spoil the circle: no animation there
    if (!document.startViewTransition || isSmallScreen.value) {
      isDark.value = !isDark.value
      return
    }

    // Marks the theme change, so the page navigations keep their own view transitions
    const root = document.documentElement
    root.dataset.themeTransition = ''
    const transition = document.startViewTransition(() => {
      isDark.value = !isDark.value
    })
    transition.finished.finally(() => delete root.dataset.themeTransition)
    await transition.ready

    root.animate(
      {
        clipPath: [
          `circle(0px at ${x}px ${y}px)`,
          `circle(${endRadius}px at ${x}px ${y}px)`
        ]
      },
      {
        duration: 500,
        easing: 'ease-in-out',
        pseudoElement: '::view-transition-new(root)'
      }
    )
  }

  return {
    isDark,
    toggleTheme
  }
}
