import { formatEventTimestamp } from '~/utils/eventDate'
import { shareImageUrl } from '~/utils/shareImage'

interface StructuredEvent {
  title: string
  description: string
  date: string
  endDate?: string | null
  location?: {
    name?: string | null
    address?: string | null
  } | null
  cover?: string | null
}

/**
 * The schema.org Event of an event page, for search results with date and place.
 * Null without a venue, which Google requires
 */
export function eventStructuredData(event: StructuredEvent, siteUrl: string) {
  const name = event.location?.name
  const address = event.location?.address
  const venue = name ?? address
  if (!venue) return null

  return {
    name: event.title,
    description: event.description,
    startDate: formatEventTimestamp(event.date),
    endDate: event.endDate ? formatEventTimestamp(event.endDate) : undefined,
    eventStatus: 'EventScheduled' as const,
    eventAttendanceMode: 'OfflineEventAttendanceMode' as const,
    location: {
      '@type': 'Place' as const,
      'name': venue,
      'address': address ?? venue
    },
    image: shareImageUrl(event.cover, siteUrl),
    organizer: {
      '@type': 'Organization' as const,
      'name': 'XPUG Trento',
      'url': siteUrl
    }
  }
}
