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

const { data: speakers } = await useAsyncData('all-speakers', () => {
  return queryCollection('speakers').all()
})

const search = ref('')
const format = ref<EventFormatFilter>('all')

/** Speaker names by the stem the events use, without the "speakers/" folder */
const speakerNames = computed(() => new Map((speakers.value ?? []).map(entry => [
  entry.stem.replace(/^speakers\//, ''),
  entry.name
])))

const filteredEvents = computed(() => filterEvents(events.value ?? [], {
  search: search.value,
  format: format.value
}, speakerNames.value))

const years = computed(() => groupEventsByYear(filteredEvents.value))

function clearFilters() {
  search.value = ''
  format.value = 'all'
}
</script>

<template>
  <UContainer>
    <UPage>
      <UPageHeader
        :title="t('events.title')"
        :description="t('events.description')"
      />

      <UPageBody>
        <EventFilters
          v-model:search="search"
          v-model:format="format"
        />

        <UEmpty
          v-if="!years.length"
          :icon="ICONS.search"
          :title="t('events.empty')"
          :description="t('events.emptyDescription')"
          :actions="[{
            label: t('events.clearFilters'),
            icon: ICONS.filterOff,
            color: 'neutral',
            variant: 'subtle',
            onClick: clearFilters
          }]"
        />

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
