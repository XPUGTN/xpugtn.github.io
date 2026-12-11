import type { EventFormat } from '#shared/constants/eventFormats'
import { ICONS } from '~/utils/icons'

export type { EventFormat }

/** How each kind of event is told apart: a theme color and an icon */
export const EVENT_FORMATS = {
  'talk': {
    color: 'primary',
    icon: ICONS.formats.talk
  },
  'coding-dojo': {
    color: 'secondary',
    icon: ICONS.formats.codingDojo
  }
} as const satisfies Record<EventFormat, {
  color: 'primary' | 'secondary'
  icon: string
}>
