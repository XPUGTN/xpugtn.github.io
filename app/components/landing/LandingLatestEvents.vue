<script setup lang="ts">
const { t } = useI18n()

const { data: events } = await useAsyncData('latest-events', () => {
  return queryCollection('events')
    .order('date', 'DESC')
    .limit(4)
    .all()
})
</script>

<template>
  <UPageSection
    :title="t('home.latestEvents')"
    :description="t('home.latestEventsDescription')"
  >
    <template #leading>
      <LandingPeaks />
    </template>

    <UBlogPosts>
      <EventCard
        v-for="event in events"
        :key="event.path"
        :event
      />
    </UBlogPosts>
    <UButton
      to="/eventi"
      :label="t('home.allEvents')"
      :trailing-icon="ICONS.arrowRight"
      color="neutral"
      variant="subtle"
      class="self-center justify-self-center"
    />
  </UPageSection>
</template>
