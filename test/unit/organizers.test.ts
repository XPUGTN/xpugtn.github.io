import { describe, expect, it } from 'vitest'
import { sortOrganizersBySurname } from '~/utils/organizers'

describe('sortOrganizersBySurname', () => {
  it('orders by the last word of the name', () => {
    const organizers = [
      { name: 'Luca Guadagnini' },
      { name: 'Giulia Benedetti' },
      { name: 'Alessio Coser' }
    ]

    expect(sortOrganizersBySurname(organizers).map(organizer => organizer.name)).toEqual([
      'Giulia Benedetti',
      'Alessio Coser',
      'Luca Guadagnini'
    ])
  })

  it('does not change the input', () => {
    const organizers = [{ name: 'B Zeta' }, { name: 'A Alfa' }]
    sortOrganizersBySurname(organizers)

    expect(organizers[0]?.name).toBe('B Zeta')
  })
})
