/**
 * Single source of truth for every icon used in the app. Check here before
 * picking an icon for a new usage — reuse an existing constant if the
 * concept already exists, rather than introducing a second icon for the
 * same idea.
 */
export const ICONS = {
  arrowLeft: 'i-lucide-arrow-left',
  arrowRight: 'i-lucide-arrow-right',
  /** Marks a control that leads to another site, as Nuxt UI's own external links */
  external: 'i-lucide-arrow-up-right',
  check: 'i-lucide-check',
  close: 'i-lucide-x',
  search: 'i-lucide-search',
  filterOff: 'i-lucide-funnel-x',
  home: 'i-lucide-house',
  lightMode: 'i-lucide-sun',
  darkMode: 'i-lucide-moon',
  calendar: 'i-lucide-calendar',
  image: 'i-lucide-image',
  location: 'i-lucide-map-pin',
  speakers: 'i-lucide-mic-vocal',
  website: 'i-lucide-globe',
  ticket: 'i-lucide-ticket',
  calendarAdd: 'i-lucide-calendar-plus',
  download: 'i-lucide-download',
  send: 'i-lucide-send',
  /** One per event format */
  formats: {
    talk: 'i-lucide-presentation',
    codingDojo: 'i-lucide-code-xml'
  },
  /** Post-event materials, keyed by EventMaterialKind */
  materials: {
    slides: 'i-lucide-presentation',
    recording: 'i-lucide-video',
    photos: 'i-lucide-images'
  },
  github: 'i-simple-icons-github',
  googleCalendar: 'i-simple-icons-googlecalendar',
  linkedin: 'i-simple-icons-linkedin',
  telegram: 'i-simple-icons-telegram',
  /** Luma's star, from the footer of its event pages: app/assets/icons/luma.svg */
  luma: 'i-brand-luma'
} as const
