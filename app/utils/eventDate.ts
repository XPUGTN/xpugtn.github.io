import { tz } from '@date-fns/tz'
import {
  format,
  parseISO
} from 'date-fns'
import { it } from 'date-fns/locale'

// Events happen in Trento: show their time there, whatever the visitor's zone
const TRENTO = tz('Europe/Rome')

/**
 * Nuxt Content stores a date-time as "2026-12-10 17:45:00", in UTC but without a zone:
 * read a zoneless value as UTC instead of local time
 */
export function parseEventTimestamp(timestamp: string): Date {
  return parseISO(timestamp, { in: tz('UTC') })
}

/** "2026-12-10T17:45:00.000Z", for the datetime attribute of a time element */
export function formatEventTimestamp(timestamp: string): string {
  return new Date(parseEventTimestamp(timestamp).getTime()).toISOString()
}

/** "10 dicembre 2026" */
export function formatEventDay(timestamp: string): string {
  return format(parseEventTimestamp(timestamp), 'd MMMM yyyy', {
    locale: it,
    in: TRENTO
  })
}

/** "18:45" */
export function formatEventTime(timestamp: string): string {
  return format(parseEventTimestamp(timestamp), 'HH:mm', { in: TRENTO })
}

/** Whether the event starts after the given moment */
export function isUpcomingEvent(timestamp: string, now: Date): boolean {
  return parseEventTimestamp(timestamp).getTime() > now.getTime()
}

/** Whether the event has ended by the given moment; without an end, whether it has started */
export function hasEventEnded(
  event: { date: string, endDate?: string | null },
  now: Date
): boolean {
  return !isUpcomingEvent(event.endDate ?? event.date, now)
}

/** "2026", the year in Trento */
export function formatEventYear(timestamp: string): string {
  return format(parseEventTimestamp(timestamp), 'yyyy', { in: TRENTO })
}

/** Events grouped by their year in Trento, keeping the order they come in */
export function groupEventsByYear<Event extends { date: string }>(events: Event[]): {
  year: string
  events: Event[]
}[] {
  const groups: { year: string, events: Event[] }[] = []
  for (const event of events) {
    const year = formatEventYear(event.date)
    const lastGroup = groups.at(-1)
    if (lastGroup?.year === year) {
      lastGroup.events.push(event)
    } else {
      groups.push({ year, events: [event] })
    }
  }
  return groups
}
