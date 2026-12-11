<script setup lang="ts">
const { format } = defineProps<{
  format: EventFormat
}>()

const { t } = useI18n()
</script>

<template>
  <UBadge
    :label="t(`event.format.${format}`)"
    :icon="EVENT_FORMATS[format].icon"
    :color="EVENT_FORMATS[format].color"
    variant="subtle"
  />
</template>
