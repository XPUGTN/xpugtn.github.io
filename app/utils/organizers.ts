/** Organizers ordered by surname, taken as the last word of the name */
export function sortOrganizersBySurname<Organizer extends { name: string }>(
  organizers: Organizer[]
): Organizer[] {
  const surname = (organizer: Organizer) => organizer.name.split(' ').at(-1) ?? ''
  return organizers.toSorted((first, second) => {
    return surname(first).localeCompare(surname(second), 'it')
  })
}
