/**
 * Single source of truth for every icon used in the app. Check here before
 * picking an icon for a new usage — reuse an existing constant if the
 * concept already exists, rather than introducing a second icon for the
 * same idea.
 */
export const ICONS = {
  arrowLeft: 'i-lucide-arrow-left',
  arrowRight: 'i-lucide-arrow-right',
  externalLink: 'i-lucide-arrow-up-right',
  chevronDown: 'i-lucide-chevron-down',
  check: 'i-lucide-check',
  close: 'i-lucide-x',
  menu: 'i-lucide-menu',
  search: 'i-lucide-search',
  home: 'i-lucide-house',
  calendar: 'i-lucide-calendar',
  location: 'i-lucide-map-pin',
  ticket: 'i-lucide-ticket',
  /** One per event format */
  formats: {
    talk: 'i-lucide-presentation',
    codingDojo: 'i-lucide-code-xml'
  },
  github: 'i-simple-icons-github',
  linkedin: 'i-simple-icons-linkedin',
  telegram: 'i-simple-icons-telegram',
  /** Luma's star, from the footer of its event pages: app/assets/icons/luma.svg */
  luma: 'i-brand-luma'
} as const
