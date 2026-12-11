import { addHours } from 'date-fns'
import { parseEventTimestamp } from '~/utils/eventDate'

/** Events without an end time are given two hours, the usual length of a meetup */
const DEFAULT_DURATION_HOURS = 2

export interface CalendarEvent {
  title: string
  /** Nuxt Content stores a missing optional field as null */
  description?: string | null
  /** Zoneless UTC timestamps, as Nuxt Content stores them */
  date: string
  endDate?: string | null
  location?: {
    name?: string | null
    address?: string | null
  } | null
  /** The absolute url of the event page */
  url: string
}

/** "Zupit, Via Torre Verde, 27, 38122 Trento TN", or undefined without a location */
export function formatEventLocation(location: CalendarEvent['location']): string | undefined {
  const parts = [location?.name, location?.address].filter(Boolean)
  return parts.length ? parts.join(', ') : undefined
}

/** "20261210T174500Z", the UTC form shared by iCalendar and Google Calendar */
function formatCalendarTimestamp(date: Date): string {
  // A plain Date: TZDate's toISOString writes "+00:00" instead of "Z"
  return new Date(date.getTime()).toISOString().replace(/[-:]/g, '').replace(/\.\d{3}/, '')
}

function eventInterval(event: CalendarEvent): { start: Date, end: Date } {
  const start = parseEventTimestamp(event.date)
  const end = event.endDate
    ? parseEventTimestamp(event.endDate)
    : addHours(start, DEFAULT_DURATION_HOURS)
  return {
    start,
    end
  }
}

function eventDetails(event: CalendarEvent): string {
  return [event.description, event.url].filter(Boolean).join('\n\n')
}

/**
 * The "add event" link of Google Calendar. Google documents no public api for it: this is the
 * template url that Luma and every "add to calendar" button use.
 */
export function googleCalendarUrl(event: CalendarEvent): string {
  const interval = eventInterval(event)
  const parameters = new URLSearchParams({
    action: 'TEMPLATE',
    text: event.title,
    dates: `${formatCalendarTimestamp(interval.start)}/${formatCalendarTimestamp(interval.end)}`,
    details: eventDetails(event)
  })
  const location = formatEventLocation(event.location)
  if (location) parameters.set('location', location)
  return `https://calendar.google.com/calendar/render?${parameters}`
}

/** Escapes a TEXT value of RFC 5545 (section 3.3.11) */
function escapeCalendarText(text: string): string {
  return text
    .replace(/\\/g, '\\\\')
    .replace(/[;,]/g, match => `\\${match}`)
    .replace(/\n/g, '\\n')
}

const MAXIMUM_LINE_OCTETS = 75

/** Folds a content line at 75 octets (RFC 5545, section 3.1) without splitting a UTF-8 character */
function foldCalendarLine(line: string): string {
  const encoder = new TextEncoder()
  const chunks: string[] = []
  let chunk = ''
  let chunkOctets = 0
  for (const character of line) {
    const characterOctets = encoder.encode(character).length
    // Continuation lines start with a space, which counts toward the limit
    const limit = chunks.length ? MAXIMUM_LINE_OCTETS - 1 : MAXIMUM_LINE_OCTETS
    if (chunkOctets + characterOctets > limit) {
      chunks.push(chunk)
      chunk = ''
      chunkOctets = 0
    }
    chunk += character
    chunkOctets += characterOctets
  }
  chunks.push(chunk)
  return chunks.join('\r\n ')
}

/** A one-event iCalendar file (RFC 5545), for Apple Calendar, Outlook and the others */
export function eventIcsContent(event: CalendarEvent, now: Date): string {
  const interval = eventInterval(event)
  const location = formatEventLocation(event.location)
  const lines = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//XPUG Trento//xpugtn.github.io//IT',
    'BEGIN:VEVENT',
    `UID:${event.url}`,
    `DTSTAMP:${formatCalendarTimestamp(now)}`,
    `DTSTART:${formatCalendarTimestamp(interval.start)}`,
    `DTEND:${formatCalendarTimestamp(interval.end)}`,
    `SUMMARY:${escapeCalendarText(event.title)}`,
    `DESCRIPTION:${escapeCalendarText(eventDetails(event))}`,
    ...(location ? [`LOCATION:${escapeCalendarText(location)}`] : []),
    `URL:${event.url}`,
    'END:VEVENT',
    'END:VCALENDAR'
  ]
  return `${lines.map(foldCalendarLine).join('\r\n')}\r\n`
}

/** A Google Maps search for the venue, through the documented Maps URLs api */
export function googleMapsUrl(location: CalendarEvent['location']): string | undefined {
  const query = formatEventLocation(location)
  if (!query) return undefined
  return `https://www.google.com/maps/search/?${new URLSearchParams({
    api: '1',
    query
  })}`
}
