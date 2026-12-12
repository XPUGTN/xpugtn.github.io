<script setup lang="ts">
import type { EventsCollectionItem } from '@nuxt/content'

const { event } = defineProps<{
  event: EventsCollectionItem
}>()

const { t } = useI18n()

const { data: speakers } = await useAsyncData(`${event.path}-speakers`, () => {
  const stems = event.speakers.map(speaker => `speakers/${speaker}`)
  return stems.length
    ? queryCollection('speakers').where('stem', 'IN', stems).all()
    : Promise.resolve([])
})

const sortedSpeakers = computed(() => sortSpeakersBySlugs(speakers.value ?? [], event.speakers))
</script>

<template>
  <section
    v-if="sortedSpeakers.length"
    class="flex flex-col gap-4"
  >
    <h2 class="text-lg font-semibold">
      {{ t('event.speakers') }}
    </h2>
    <div
      v-for="speaker in sortedSpeakers"
      :key="speaker.stem"
      class="flex flex-col gap-2"
    >
      <UUser
        :name="speaker.name"
        :description="speaker.role ?? undefined"
        :avatar="{
          src: speaker.photo ?? undefined,
          alt: speaker.name
        }"
        :to="`/speaker#${speakerSlug(speaker.stem)}`"
        size="xl"
        class="self-start"
      />
      <p
        v-if="speaker.bio"
        class="text-sm text-toned"
      >
        {{ speaker.bio }}
      </p>
    </div>
  </section>
</template>
