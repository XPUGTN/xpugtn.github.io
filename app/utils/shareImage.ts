const DEFAULT_SHARE_IMAGE = '/images/og-default.png'

/** The absolute URL of a link preview image: an event's cover, or the site's own without one */
export function shareImageUrl(cover: string | null | undefined, siteUrl: string): string {
  return new URL(cover ?? DEFAULT_SHARE_IMAGE, siteUrl).href
}
