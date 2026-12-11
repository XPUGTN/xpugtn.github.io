import * as v from 'valibot'
import { EVENT_FORMAT_VALUES } from '#shared/constants/eventFormats'

export const TALK_PROPOSAL_FORMATS = EVENT_FORMAT_VALUES

export const ABSTRACT_MINIMUM_LENGTH = 50

interface TalkProposalMessages {
  required: string
  email: string
  abstractTooShort: string
}

export function createTalkProposalSchema(messages: TalkProposalMessages) {
  const requiredText = v.pipe(
    v.string(messages.required),
    v.trim(),
    v.minLength(1, messages.required)
  )

  return v.object({
    name: requiredText,
    email: v.pipe(
      v.string(messages.required),
      v.trim(),
      v.minLength(1, messages.required),
      v.email(messages.email)
    ),
    title: requiredText,
    format: v.picklist(TALK_PROPOSAL_FORMATS, messages.required),
    abstract: v.pipe(
      v.string(messages.required),
      v.trim(),
      v.minLength(1, messages.required),
      v.minLength(ABSTRACT_MINIMUM_LENGTH, messages.abstractTooShort)
    ),
    bio: v.optional(v.string(), ''),
    notes: v.optional(v.string(), '')
  })
}

export type TalkProposal = v.InferOutput<ReturnType<typeof createTalkProposalSchema>>
