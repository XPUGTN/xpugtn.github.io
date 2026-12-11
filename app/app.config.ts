export default defineAppConfig({
  ui: {
    colors: {
      primary: 'teal',
      neutral: 'abyss'
    },
    // Tailwind v4 leaves buttons with the default cursor
    button: {
      slots: {
        base: 'cursor-pointer disabled:cursor-not-allowed'
      }
    }
  }
})
