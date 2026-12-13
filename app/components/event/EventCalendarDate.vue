<script setup lang="ts">
import type { DropdownMenuItem } from '@nuxt/ui'

// The event's date and time, opening a menu to add the event to a calendar

const { event } = defineProps<{
  event: CalendarEvent
}>()

const { t } = useI18n()

function downloadIcsFile() {
  const blob = new Blob([eventIcsContent(event, new Date())], { type: 'text/calendar' })
  const link = document.createElement('a')
  link.href = URL.createObjectURL(blob)
  link.download = `${event.url.split('/').pop() ?? 'evento'}.ics`
  link.click()
  // Revoked on the next task: Safari drops the download when the url goes at once
  setTimeout(() => URL.revokeObjectURL(link.href))
}

const items = computed<DropdownMenuItem[]>(() => [
  {
    label: t('event.googleCalendar'),
    icon: ICONS.googleCalendar,
    to: googleCalendarUrl(event),
    target: '_blank'
  },
  {
    label: t('event.icsFile'),
    icon: ICONS.download,
    onSelect: downloadIcsFile
  }
])
</script>

<template>
  <UDropdownMenu
    :items="items"
    :content="{ align: 'start' }"
  >
    <UTooltip :text="t('event.addToCalendar')">
      <UButton
        :icon="ICONS.calendarAdd"
        :trailing-icon="ICONS.external"
        :label="`${formatEventDay(event.date)}, ${formatEventTime(event.date)}`"
        color="neutral"
        variant="link"
        class="px-0 text-muted"
        :ui="{ trailingIcon: 'size-4' }"
      />
    </UTooltip>
  </UDropdownMenu>
</template>
