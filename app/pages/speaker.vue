<script setup lang="ts">
import { peakAccent } from '~/utils/peakAccents'

const { t } = useI18n()

useSeoMeta({
  title: () => t('speakers.title'),
  description: () => t('speakers.description')
})

const { data: speakers } = await useAsyncData('all-speakers-page', () => {
  return queryCollection('speakers')
    .order('name', 'ASC')
    .all()
})

const { data: events } = await useAsyncData('all-events-by-speaker', () => {
  return queryCollection('events').all()
})

const eventsBySpeaker = computed(() => groupEventsBySpeaker(events.value ?? []))
</script>

<template>
  <UContainer>
    <UPage>
      <UPageHeader
        :title="t('speakers.title')"
        :description="t('speakers.description')"
      >
        <template #headline>
          <LogoPeaks />
        </template>
      </UPageHeader>

      <UPageBody>
        <div class="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <SpeakerCard
            v-for="(speaker, index) in speakers"
            :key="speaker.stem"
            :speaker
            :class="peakAccent(index)"
            :events="eventsBySpeaker.get(speakerSlug(speaker.stem)) ?? []"
          />
        </div>
      </UPageBody>
    </UPage>
  </UContainer>
</template>
