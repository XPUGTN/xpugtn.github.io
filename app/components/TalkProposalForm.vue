<script setup lang="ts">
import type {
  FormErrorEvent,
  FormSubmitEvent,
  TabsItem
} from '@nuxt/ui'
import {
  ABSTRACT_MINIMUM_LENGTH,
  createTalkProposalSchema,
  type TalkProposal
} from '#shared/schemas/talkProposal'
import { EVENT_FORMAT_VALUES } from '#shared/constants/eventFormats'

const { t } = useI18n()

const schema = createTalkProposalSchema({
  required: t('talkProposal.validation.required'),
  email: t('talkProposal.validation.email'),
  abstractTooShort: t(
    'talkProposal.validation.abstractTooShort',
    { count: ABSTRACT_MINIMUM_LENGTH }
  )
})

const state = reactive({
  name: '',
  email: '',
  title: '',
  format: 'talk' as TalkProposal['format'],
  abstract: '',
  bio: '',
  notes: ''
})

const formatItems = computed<TabsItem[]>(() => EVENT_FORMAT_VALUES.map(format => ({
  label: t(`event.format.${format}`),
  value: format,
  icon: EVENT_FORMAT_STYLES[format].icon
})))

/** The mailto link of the last submitted proposal, shown again in case the mail client didn't open */
const mailtoUrl = ref<string>()

function onSubmit(event: FormSubmitEvent<TalkProposal>) {
  mailtoUrl.value = talkProposalMailtoUrl(event.data)
  window.location.href = mailtoUrl.value
}

/** The first field to fix takes the focus, so the keyboard and screen readers land on it */
async function onError(event: FormErrorEvent) {
  const firstId = event.errors[0]?.id
  // The form is disabled while it submits, and a disabled field cannot take the focus
  await nextTick()
  if (firstId) document.getElementById(firstId)?.focus()
}
</script>

<template>
  <UAlert
    v-if="mailtoUrl"
    color="primary"
    variant="subtle"
    :icon="ICONS.send"
    :title="t('talkProposal.opened.title')"
    :description="t('talkProposal.opened.description')"
    :actions="[
      {
        label: t('talkProposal.opened.reopen'),
        to: mailtoUrl,
        icon: ICONS.send
      },
      {
        label: t('talkProposal.opened.edit'),
        color: 'neutral',
        variant: 'outline',
        onClick: () => (mailtoUrl = undefined)
      }
    ]"
  />

  <UForm
    v-else
    :schema
    :state
    class="flex flex-col"
    @submit="onSubmit"
    @error="onError"
  >
    <UFormField
      name="format"
      :label="t('talkProposal.fields.format')"
    >
      <UTabs
        v-model="state.format"
        :items="formatItems"
        :content="false"
        :aria-label="t('talkProposal.fields.format')"
        role="group"
        size="sm"
      />
    </UFormField>

    <div class="grid gap-x-4 md:grid-cols-2">
      <UFormField
        name="name"
        :label="t('talkProposal.fields.name')"
        required
      >
        <UInput
          v-model="state.name"
          autocomplete="name"
          class="w-full"
        />
      </UFormField>

      <UFormField
        name="email"
        :label="t('talkProposal.fields.email')"
        required
      >
        <UInput
          v-model="state.email"
          type="email"
          autocomplete="email"
          class="w-full"
        />
      </UFormField>
    </div>

    <UFormField
      name="title"
      :label="t('talkProposal.fields.title')"
      required
    >
      <UInput
        v-model="state.title"
        class="w-full"
      />
    </UFormField>

    <UFormField
      name="abstract"
      :label="t('talkProposal.fields.abstract')"
      :hint="t('talkProposal.hints.abstract', { count: ABSTRACT_MINIMUM_LENGTH })"
      required
    >
      <UTextarea
        v-model="state.abstract"
        :rows="4"
        class="w-full"
      />
    </UFormField>

    <div class="grid gap-x-4 md:grid-cols-2">
      <UFormField
        name="bio"
        :label="t('talkProposal.fields.bio')"
        :hint="t('talkProposal.hints.optional')"
      >
        <UTextarea
          v-model="state.bio"
          :rows="2"
          class="w-full"
        />
      </UFormField>

      <UFormField
        name="notes"
        :label="t('talkProposal.fields.notes')"
        :hint="t('talkProposal.hints.optional')"
      >
        <UTextarea
          v-model="state.notes"
          :rows="2"
          class="w-full"
        />
      </UFormField>
    </div>

    <UButton
      type="submit"
      :label="t('talkProposal.submit')"
      :icon="ICONS.send"
      class="self-start"
    />
  </UForm>
</template>
