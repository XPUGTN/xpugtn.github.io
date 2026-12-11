/** The slug the events use for a speaker: its stem without the "speakers/" folder */
export function speakerSlug(stem: string): string {
  return stem.replace(/^speakers\//, '')
}

/** The events of each speaker slug, oldest first */
export function groupEventsBySpeaker<Event extends {
  date: string
  speakers: string[]
}>(events: Event[]): Map<string, Event[]> {
  const eventsBySpeaker = new Map<string, Event[]>()
  const sortedEvents = events.toSorted((first, second) => first.date.localeCompare(second.date))
  for (const event of sortedEvents) {
    for (const slug of event.speakers) {
      eventsBySpeaker.set(slug, [...eventsBySpeaker.get(slug) ?? [], event])
    }
  }
  return eventsBySpeaker
}
