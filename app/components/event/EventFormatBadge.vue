<script setup lang="ts">
import type { EventFormat } from '#shared/constants/eventFormats'

const { format } = defineProps<{
  format: EventFormat
}>()

const { t } = useI18n()
</script>

<template>
  <UBadge
    :label="t(`event.format.${format}`)"
    :icon="EVENT_FORMAT_STYLES[format].icon"
    :color="EVENT_FORMAT_STYLES[format].color"
    variant="subtle"
  />
</template>
