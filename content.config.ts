// Relative: the Nuxt aliases are not resolved when Nuxt Content loads this file
import {
  defineCollection,
  defineContentConfig
} from '@nuxt/content'
import { EVENT_FORMAT_VALUES } from './shared/constants/eventFormats'
import {
  array,
  isoTimestamp,
  object,
  optional,
  picklist,
  pipe,
  record,
  string,
  url
} from 'valibot'

export default defineContentConfig({
  collections: {
    events: defineCollection({
      type: 'page',
      source: {
        include: 'events/*.md',
        // Italian URLs: /eventi/<file name>
        prefix: '/eventi'
      },
      schema: object({
        /** Start, as an ISO timestamp in UTC */
        date: pipe(string(), isoTimestamp()),
        endDate: optional(pipe(string(), isoTimestamp())),
        format: picklist(EVENT_FORMAT_VALUES),
        /** File names of the speakers collection, without extension */
        speakers: array(string()),
        /** Absent when no source names the venue */
        location: optional(object({
          name: optional(string()),
          address: optional(string())
        })),
        /** Absent before autumn 2025, when events were not on Luma yet */
        luma: optional(object({
          url: pipe(string(), url()),
          eventId: string()
        })),
        /** Post-event materials, each absent until published */
        recap: optional(object({
          slides: optional(pipe(string(), url())),
          recording: optional(pipe(string(), url())),
          photos: optional(pipe(string(), url()))
        })),
        /** Path under public/; absent when no graphic was made */
        cover: optional(string())
      })
    }),
    speakers: defineCollection({
      type: 'data',
      source: 'speakers/*.yml',
      schema: object({
        name: string(),
        role: optional(string()),
        bio: optional(string()),
        /** Path under public/images/speakers/; absent when there is no photo */
        photo: optional(string()),
        /** Profile URLs keyed by network: linkedin, github, website */
        links: optional(record(string(), pipe(string(), url())))
      })
    }),
    hosts: defineCollection({
      type: 'data',
      source: 'hosts/*.yml',
      schema: object({
        /** Same text as the events' `location.name`, which joins the two */
        name: string(),
        /** Path under public/, for the dark theme; absent when there is no logo */
        logo: optional(string()),
        /** Dark version of a light logo, for the light theme; absent when `logo` reads on both */
        lightThemeLogo: optional(string()),
        url: optional(pipe(string(), url())),
        /** Caption under the logo when the name is too long; a line break splits it */
        label: optional(string())
      })
    }),
    organizers: defineCollection({
      type: 'data',
      source: 'organizers/*.yml',
      schema: object({
        name: string(),
        /** File name of the speakers collection, when the organizer also spoke */
        speaker: optional(string()),
        /** Path under public/; absent when there is no photo */
        photo: optional(string())
      })
    })
  }
})
