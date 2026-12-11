<script setup lang="ts">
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
      />

      <UPageBody>
        <div class="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <SpeakerCard
            v-for="speaker in speakers"
            :key="speaker.stem"
            :speaker
            :events="eventsBySpeaker.get(speakerSlug(speaker.stem)) ?? []"
          />
        </div>

        <UPageCTA
          :title="t('speakers.callToAction.title')"
          :description="t('speakers.callToAction.description')"
          :links="[{
            label: t('community.telegram'),
            to: COMMUNITY_LINKS.telegram,
            target: '_blank',
            icon: ICONS.telegram
          }]"
        />
      </UPageBody>
    </UPage>
  </UContainer>
</template>
