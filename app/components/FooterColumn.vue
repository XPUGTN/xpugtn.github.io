<script setup lang="ts">
// Copied from another project (app/components/FooterColumn.vue); heading style from another project (the component)
const { title } = defineProps<{ title: string }>()
</script>

<template>
  <div class="flex flex-col gap-2.5">
    <h2 class="font-mono text-xs font-semibold uppercase tracking-[0.17em] text-footer-muted">
      {{ title }}
    </h2>
    <slot />
  </div>
</template>
