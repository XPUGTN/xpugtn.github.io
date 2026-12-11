import {
  defineCollection,
  defineContentConfig
} from '@nuxt/content'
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
        format: picklist(['talk', 'coding-dojo']),
        /** File names of the speakers collection, without extension */
        speakers: array(string()),
        location: object({
          name: optional(string()),
          address: string()
        }),
        luma: object({
          url: pipe(string(), url()),
          eventId: string()
        }),
        /** Path under public/ */
        cover: string()
      })
    }),
    speakers: defineCollection({
      type: 'data',
      source: 'speakers/*.yml',
      schema: object({
        name: string(),
        role: optional(string()),
        bio: optional(string()),
        /** Profile URLs keyed by network: linkedin, github, website */
        links: optional(record(string(), pipe(string(), url())))
      })
    })
  }
})
