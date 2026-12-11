<script setup lang="ts">
import type { EventsCollectionItem } from '@nuxt/content'

// Leans towards the pointer and shines like the achievements of UnitnSkillTree
// (app/components/achievements/StAchievement.vue): the next event shines on its own, the others
// when hovered

const { event } = defineProps<{
  event: EventsCollectionItem
}>()

const card = useTemplateRef('card')
const cardElement = computed(() => unrefElement(card) as HTMLElement | undefined)
usePointerLean(cardElement)

// The site is static: whether the event is still ahead is known only in the visitor's browser
const isMounted = useMounted()
const isUpcoming = computed(() => isMounted.value && isUpcomingEvent(event.date, new Date()))
</script>

<template>
  <UBlogPost
    ref="card"
    :to="event.path"
    :title="event.title"
    :date="formatEventTimestamp(event.date)"
    :image="{
      src: eventCover(event.cover),
      alt: event.title,
      style: { viewTransitionName: eventCoverTransitionName(event.path) },
      class: '[view-transition-class:event-cover]'
    }"
    :ui="hasFallbackCover(event.cover) ? { image: FALLBACK_COVER_CLASS } : undefined"
    :data-upcoming="isUpcoming"
    class="event-card"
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

<style scoped>
/* Leans towards the pointer: only transform moves */
.event-card {
  overflow: hidden;
  transform: perspective(900px) translateY(var(--lift, 0)) rotateX(var(--lean-x, 0deg))
    rotateY(var(--lean-y, 0deg));
  transition: transform 140ms ease-out;
  will-change: transform;
}

.event-card:hover {
  --lift: -3px;
}

/* The shine, as on Steam: a light band that sweeps across, then rests */
.event-card::after {
  content: '';
  position: absolute;
  inset: 0;
  background: linear-gradient(115deg, transparent 40%, var(--color-shine) 50%, transparent 60%);
  transform: translateX(-100%);
  opacity: 0;
  pointer-events: none;
}

.event-card:hover::after {
  animation: event-card-shine 900ms ease-in-out;
}

.event-card[data-upcoming='true']::after {
  animation: event-card-shine 4s ease-in-out infinite;
}

@keyframes event-card-shine {
  0% {
    transform: translateX(-100%);
    opacity: 1;
  }
  100% {
    transform: translateX(100%);
    opacity: 0;
  }
}

@media (prefers-reduced-motion: reduce) {
  .event-card {
    transition: none;
  }

  .event-card::after {
    display: none;
  }
}
</style>
