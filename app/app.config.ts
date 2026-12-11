export default defineAppConfig({
  ui: {
    colors: {
      primary: 'teal',
      secondary: 'sunset',
      neutral: 'abyss'
    },
    // The event cards: teal on the white page, a tighter body for four per row
    blogPost: {
      variants: {
        orientation: {
          vertical: {
            body: 'p-4 sm:p-4'
          }
        },
        variant: {
          outline: {
            root: 'bg-teal-100 ring-teal-200 dark:bg-default dark:ring-default'
          }
        }
      },
      compoundVariants: [
        {
          variant: 'outline',
          to: true,
          class: {
            root: 'hover:bg-teal-200/60 dark:hover:bg-elevated/50'
          }
        }
      ]
    },
    // Four events per row, on the home and in the archive, rows as close as the columns
    blogPosts: {
      base: 'lg:gap-y-8',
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
