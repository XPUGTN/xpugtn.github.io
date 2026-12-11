<script setup lang="ts">
import type { EventsCollectionItem } from '@nuxt/content'

const { event } = defineProps<{
  event: EventsCollectionItem
}>()

const { t } = useI18n()
</script>

<template>
  <UBlogPost
    :to="event.path"
    :title="event.title"
    :date="formatEventTimestamp(event.date)"
    :badge="t(`event.format.${event.format}`)"
    :image="{
      src: event.cover,
      alt: event.title,
      style: { viewTransitionName: eventCoverTransitionName(event.path) },
      class: '[view-transition-class:event-cover]'
    }"
  >
    <template #badge>
      <EventFormatBadge :format="event.format" />
    </template>
    <!-- UBlogPost would reformat the date prop in UTC, in its own style -->
    <template #date>
      {{ formatEventDay(event.date) }}
    </template>
  </UBlogPost>
</template>
