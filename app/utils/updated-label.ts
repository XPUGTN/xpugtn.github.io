// Copied from another project (app/utils/updated-label.ts)
import type { TimeSince } from '#shared/utils/timeSince'

const RELATIVE_UNITS = {
  minutes: 'minute',
  hours: 'hour',
  days: 'day',
  months: 'month',
  years: 'year'
} as const

/** Relative time of the last update in the given locale ("5 minuti fa"), empty for now or unknown */
export function formatRelativeUpdate(since: TimeSince | null, locale: string): string {
  if (!since || since.unit === 'now') return ''
  const relativeFormat = new Intl.RelativeTimeFormat(locale, { numeric: 'always' })
  return relativeFormat.format(-since.count, RELATIVE_UNITS[since.unit])
}
