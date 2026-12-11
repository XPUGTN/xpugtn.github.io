// Shown for the few events whose graphic is lost
const FALLBACK_COVER = '/logo.svg'

// Nuxt Content stores a missing optional field as null
export function eventCover(cover: string | null | undefined): string {
  return cover ?? FALLBACK_COVER
}

/** The logo standing in for a cover is shown whole, not cropped */
export const FALLBACK_COVER_CLASS = 'object-contain p-4'

export function hasFallbackCover(cover: string | null | undefined): boolean {
  return cover === null || cover === undefined
}

/** The cover's view transition name, shared by the card and the detail page */
export function eventCoverTransitionName(path: string): string {
  return `event-cover-${path.split('/').pop()}`
}
