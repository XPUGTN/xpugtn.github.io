import {
  describe,
  expect,
  it
} from 'vitest'
import {
  type EventFilters,
  filterEvents
} from '~/utils/eventFilters'

const events = [
  {
    title: 'LLM@localhost',
    description: 'Modelli in locale, perché il cloud non basta',
    format: 'talk',
    speakers: ['gianni-bombelli']
  },
  {
    title: 'Coding Dojo: 12 Factor App',
    format: 'coding-dojo',
    speakers: []
  }
]
const speakerNames = new Map([['gianni-bombelli', 'Gianni Bombelli']])
const noFilters: EventFilters = {
  search: '',
  format: 'all'
}

describe('filterEvents', () => {
  it('keeps every event without filters', () => {
    expect(filterEvents(events, noFilters, speakerNames)).toHaveLength(2)
  })

  it('keeps one format', () => {
    const result = filterEvents(events, {
      ...noFilters,
      format: 'coding-dojo'
    }, speakerNames)
    expect(result.map(event => event.title)).toEqual(['Coding Dojo: 12 Factor App'])
  })

  it('searches the speaker names, ignoring case and accents', () => {
    expect(filterEvents(events, {
      ...noFilters,
      search: 'bombelli'
    }, speakerNames)).toHaveLength(1)
    expect(filterEvents(events, {
      ...noFilters,
      search: '  PERCHE '
    }, speakerNames)).toHaveLength(1)
  })

  it('combines the filters', () => {
    expect(filterEvents(events, {
      search: 'dojo',
      format: 'talk'
    }, speakerNames)).toHaveLength(0)
  })
})

describe('filterEvents with null fields', () => {
  it('handles a null description', () => {
    const found = filterEvents([
      {
        title: 'Dojo',
        description: null,
        format: 'coding-dojo',
        speakers: []
      }
    ], {
      search: 'dojo',
      format: 'all'
    }, new Map())
    expect(found).toHaveLength(1)
  })
})
