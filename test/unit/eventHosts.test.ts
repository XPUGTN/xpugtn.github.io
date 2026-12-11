import {
  describe,
  expect,
  it
} from 'vitest'
import {
  groupEventHosts,
  joinHostDetails
} from '~/utils/eventHosts'

describe('groupEventHosts', () => {
  it('counts events per host and keeps the latest date', () => {
    const hosts = groupEventHosts([
      { date: '2025-01-10 17:45:00', location: { name: 'Zupit' } },
      { date: '2025-03-10 17:45:00', location: { name: 'Zupit' } }
    ])

    expect(hosts).toEqual([
      {
        name: 'Zupit',
        eventCount: 2,
        latestDate: '2025-03-10 17:45:00'
      }
    ])
  })

  it('ignores missing, null and blank names', () => {
    const hosts = groupEventHosts([
      { date: '2025-01-10 17:45:00' },
      { date: '2025-01-11 17:45:00', location: null },
      { date: '2025-01-12 17:45:00', location: { name: null } },
      { date: '2025-01-13 17:45:00', location: { name: '  ' } }
    ])

    expect(hosts).toEqual([])
  })

  it('sorts by count, then by recency', () => {
    const hosts = groupEventHosts([
      { date: '2025-05-01 17:45:00', location: { name: 'Old' } },
      { date: '2025-06-01 17:45:00', location: { name: 'Recent' } },
      { date: '2024-01-01 17:45:00', location: { name: 'Frequent' } },
      { date: '2024-02-01 17:45:00', location: { name: 'Frequent' } }
    ])

    expect(hosts.map(host => host.name)).toEqual(['Frequent', 'Recent', 'Old'])
  })
})

describe('joinHostDetails', () => {
  const hosts = [
    { name: 'Zupit', eventCount: 2, latestDate: '2025-03-10 17:45:00' },
    { name: 'NoYaml', eventCount: 1, latestDate: '2025-02-10 17:45:00' },
    { name: 'NoLogo', eventCount: 1, latestDate: '2025-01-10 17:45:00' }
  ]

  it('adds logo and url by name and keeps the order', () => {
    const joined = joinHostDetails(hosts, [
      { name: 'NoLogo', logo: null, url: null },
      { name: 'Zupit', logo: '/images/hosts/zupit.svg', lightThemeLogo: '/images/hosts/zupit-light-theme.svg', url: 'https://zupit.it', label: 'Zupit\nTrento' }
    ])

    expect(joined).toEqual([
      { name: 'Zupit', label: 'Zupit\nTrento', logo: '/images/hosts/zupit.svg', lightThemeLogo: '/images/hosts/zupit-light-theme.svg', url: 'https://zupit.it' },
      { name: 'NoYaml', label: 'NoYaml', logo: undefined, lightThemeLogo: undefined, url: undefined },
      { name: 'NoLogo', label: 'NoLogo', logo: undefined, lightThemeLogo: undefined, url: undefined }
    ])
  })
})
