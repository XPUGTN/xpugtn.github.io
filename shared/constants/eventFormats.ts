/** The kinds of event, the single source for the content schema, the filters and the proposal form */
export const EVENT_FORMAT_VALUES = [
  'talk',
  'coding-dojo'
] as const

export type EventFormat = typeof EVENT_FORMAT_VALUES[number]
