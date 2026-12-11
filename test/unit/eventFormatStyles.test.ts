import {
  describe,
  expect,
  it
} from 'vitest'
import { EVENT_FORMAT_VALUES } from '#shared/constants/eventFormats'
import { EVENT_FORMAT_STYLES } from '~/utils/eventFormatStyles'

describe('event format styles', () => {
  it('has a style for every format', () => {
    expect(Object.keys(EVENT_FORMAT_STYLES).sort()).toEqual([...EVENT_FORMAT_VALUES].sort())
  })
})
