export default defineAppConfig({
  ui: {
    colors: {
      primary: 'teal',
      secondary: 'sunset',
      neutral: 'abyss'
    },
    // A compact rhythm: Nuxt UI's page spacing is made for long marketing pages
    pageHero: {
      slots: {
        container: 'pt-16 sm:pt-20 lg:pt-24 pb-10 sm:pb-12 lg:pb-16 gap-10 sm:gap-y-12'
      }
    },
    pageSection: {
      slots: {
        container: 'py-10 sm:py-12 lg:py-16 gap-6 sm:gap-10'
      },
      variants: {
        title: {
          // The subtitle close to its title
          true: {
            description: 'mt-2'
          }
        }
      }
    },
    pageCTA: {
      slots: {
        container: 'px-6 py-8 sm:px-12 sm:py-12 lg:px-16 lg:py-12 gap-6 sm:gap-8'
      }
    },
    pageHeader: {
      slots: {
        root: 'py-6'
      }
    },
    pageBody: {
      base: 'mt-6 pb-16 space-y-8'
    },
    // The event cards: white on the light page, darker than the dark one, a tighter body for four per row
    blogPost: {
      slots: {
        // The cover keeps its rounded corners, as in the card-to-page transition; on the frame,
        // so they survive the hover zoom
        header: 'rounded-lg'
      },
      variants: {
        orientation: {
          vertical: {
            body: 'p-4 sm:p-4'
          }
        },
        variant: {
          outline: {
            root: 'bg-default ring-default shadow-sm dark:bg-abyss-950 dark:ring-abyss-800'
          }
        }
      },
      compoundVariants: [
        {
          variant: 'outline',
          to: true,
          class: {
            root: 'hover:bg-teal-200/60 dark:hover:bg-abyss-950/70'
          }
        }
      ]
    },
    // The speaker cards look like the event cards
    pageCard: {
      variants: {
        variant: {
          outline: {
            root: 'bg-default ring-default shadow-sm dark:bg-abyss-950 dark:ring-abyss-800'
          }
        }
      }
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
    // The header links in the theme's text colour, not the muted grey, like the tabs
    navigationMenu: {
      variants: {
        active: {
          false: {
            link: 'text-default',
            linkLeadingIcon: 'text-toned'
          }
        }
      }
    },
    // The unselected tabs in the theme's text colour, not the muted grey
    tabs: {
      slots: {
        trigger: 'cursor-pointer data-[state=inactive]:text-default hover:data-[state=inactive]:not-disabled:text-highlighted'
      }
    },
    // Each field keeps a line free below it for its error, so a message never moves what follows
    formField: {
      slots: {
        container: 'pb-5',
        error: 'absolute inset-x-0 bottom-0 mt-0 truncate'
      }
    },
    dropdownMenu: {
      slots: {
        item: 'cursor-pointer'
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
