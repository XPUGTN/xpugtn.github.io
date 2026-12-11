import type { EventFormat } from '#shared/constants/eventFormats'

export type EventFormatFilter = 'all' | EventFormat

export interface EventFilters {
  search: string
  format: EventFormatFilter
}

interface FilterableEvent {
  title: string
  description?: string | null
  format: string
  speakers: string[]
}

/** Lowercase and without accents, so "perche" finds "perché" */
function normalizeText(text: string): string {
  return text.normalize('NFD').replace(/\p{Diacritic}/gu, '').toLowerCase()
}

/**
 * The events that match both filters. The search looks in the title, the description and
 * the speakers' names.
 */
export function filterEvents<Event extends FilterableEvent>(
  events: Event[],
  filters: EventFilters,
  speakerNames: ReadonlyMap<string, string>
): Event[] {
  const search = normalizeText(filters.search.trim())
  return events.filter((event) => {
    if (filters.format !== 'all' && event.format !== filters.format) return false
    if (!search) return true
    const text = [
      event.title,
      event.description,
      ...event.speakers.map(speaker => speakerNames.get(speaker))
    ].filter(Boolean).join(' ')
    return normalizeText(text).includes(search)
  })
}
