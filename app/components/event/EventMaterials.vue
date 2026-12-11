<script setup lang="ts">
import type { EventsCollectionItem } from '@nuxt/content'

// Slides, recording and photos published after the event

const { event } = defineProps<{
  event: EventsCollectionItem
}>()

const { t } = useI18n()

const materials = computed(() => eventMaterials(event.recap))
</script>

<template>
  <section
    v-if="materials.length"
    class="flex flex-col gap-2"
  >
    <h2 class="text-lg font-semibold">
      {{ t('event.materials.title') }}
    </h2>
    <UButton
      v-for="material in materials"
      :key="material.kind"
      :to="material.url"
      target="_blank"
      :label="t(`event.materials.${material.kind}`)"
      :icon="ICONS.materials[material.kind]"
      color="neutral"
      variant="outline"
      class="justify-start"
    />
  </section>
</template>
