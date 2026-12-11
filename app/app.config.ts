export default defineAppConfig({
  ui: {
    colors: {
      primary: 'teal',
      secondary: 'sunset',
      neutral: 'abyss'
    },
    // Four events per row, on the home and in the archive
    blogPosts: {
      variants: {
        orientation: {
          horizontal: 'lg:grid-cols-4'
        }
      }
    },
    // Tailwind v4 leaves buttons with the default cursor
    button: {
      slots: {
        base: 'cursor-pointer disabled:cursor-not-allowed'
      }
    }
  }
})
