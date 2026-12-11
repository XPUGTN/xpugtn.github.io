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
</script>

<template>
  <section
    v-if="speakers?.length"
    class="flex flex-col gap-4"
  >
    <h2 class="text-lg font-semibold">
      {{ t('event.speakers') }}
    </h2>
    <div
      v-for="speaker in speakers"
      :key="speaker.stem"
      class="flex flex-col gap-1"
    >
      <UButton
        :to="`/speaker#${speakerSlug(speaker.stem)}`"
        :label="speaker.name"
        color="neutral"
        variant="link"
        class="self-start px-0 font-medium"
      />
      <p
        v-if="speaker.role"
        class="text-sm text-muted"
      >
        {{ speaker.role }}
      </p>
      <p
        v-if="speaker.bio"
        class="text-sm text-toned"
      >
        {{ speaker.bio }}
      </p>
    </div>
  </section>
</template>
