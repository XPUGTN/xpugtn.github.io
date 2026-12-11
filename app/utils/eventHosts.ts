interface HostedEvent {
  /** Content stores the date as `2026-12-10 17:45:00`, which sorts as text */
  date: string
  location?: { name?: string | null } | null
}

export interface EventHost {
  name: string
  eventCount: number
  latestDate: string
}

/** The places that hosted events, the most used first, then the most recent */
export function groupEventHosts(events: HostedEvent[]): EventHost[] {
  const hosts = new Map<string, EventHost>()

  for (const event of events) {
    const name = event.location?.name?.trim()
    if (!name) {
      continue
    }
    const host = hosts.get(name)
    if (host) {
      host.eventCount += 1
      if (event.date > host.latestDate) {
        host.latestDate = event.date
      }
    } else {
      hosts.set(name, {
        name,
        eventCount: 1,
        latestDate: event.date
      })
    }
  }

  return [...hosts.values()].sort((first, second) => {
    if (first.eventCount !== second.eventCount) {
      return second.eventCount - first.eventCount
    }
    return second.latestDate.localeCompare(first.latestDate)
  })
}
