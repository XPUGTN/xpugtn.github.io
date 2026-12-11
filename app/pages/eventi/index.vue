<script setup lang="ts">
const { t } = useI18n()

useSeoMeta({
  title: () => t('events.title'),
  description: () => t('events.description')
})

const { data: events } = await useAsyncData('all-events', () => {
  return queryCollection('events')
    .order('date', 'DESC')
    .all()
})

const years = computed(() => groupEventsByYear(events.value ?? []))
</script>

<template>
  <UContainer>
    <UPage>
      <UPageHeader
        :title="t('events.title')"
        :description="t('events.description')"
      />

      <UPageBody>
        <section
          v-for="group in years"
          :key="group.year"
          class="flex flex-col gap-6"
        >
          <h2 class="text-2xl font-semibold">
            {{ group.year }}
          </h2>
          <UBlogPosts>
            <EventCard
              v-for="event in group.events"
              :key="event.path"
              :event
            />
          </UBlogPosts>
        </section>
      </UPageBody>
    </UPage>
  </UContainer>
</template>
