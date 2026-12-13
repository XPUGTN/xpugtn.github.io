<script setup lang="ts">
import type { EventsCollectionItem } from '@nuxt/content'

// The event's format, date and place, for the header of its page

const { event } = defineProps<{
  event: EventsCollectionItem
}>()

const { t } = useI18n()

const site = useSiteConfig()
const calendarEvent = computed(() => ({
  title: event.title,
  description: event.description,
  date: event.date,
  endDate: event.endDate,
  location: event.location,
  url: new URL(event.path, site.url).href
}))
const mapsUrl = computed(() => googleMapsUrl(event.location))
</script>

<template>
  <EventFormatBadge
    :format="event.format"
    class="mb-3"
  />
  <ul class="flex flex-col gap-2 text-muted">
    <li>
      <EventCalendarDate :event="calendarEvent" />
    </li>
    <li v-if="event.location && mapsUrl">
      <UTooltip :text="t('event.openInMaps')">
        <UButton
          :to="mapsUrl"
          target="_blank"
          :icon="ICONS.location"
          :trailing-icon="ICONS.external"
          color="neutral"
          variant="link"
          class="items-start px-0 text-left text-muted"
          :ui="{
            leadingIcon: 'mt-0.5',
            trailingIcon: 'ms-0 mt-0.5 size-4'
          }"
        >
          <span class="flex flex-wrap gap-x-1.5">
            <strong v-if="event.location.name">{{ event.location.name }}</strong>
            <template v-if="event.location.address">{{ event.location.address }}</template>
          </span>
        </UButton>
      </UTooltip>
    </li>
  </ul>
</template>
