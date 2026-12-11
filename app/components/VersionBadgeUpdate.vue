<script setup lang="ts">
// Copied from another project (app/components/VersionBadgeUpdate.vue)
const {
  shortSha,
  updatedLabel,
  updatedAtText
} = defineProps<{
  shortSha: string
  updatedLabel: string
  updatedAtText: string
}>()

const hasBoth = computed(() => !!shortSha && !!updatedLabel)
</script>

<template>
  <span v-if="shortSha">{{ shortSha }}</span>
  <span v-if="hasBoth"> • </span>
  <UTooltip
    v-if="updatedLabel"
    :text="updatedAtText"
  >
    <span class="cursor-default">{{ updatedLabel }}</span>
  </UTooltip>
</template>
