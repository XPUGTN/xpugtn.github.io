<script setup lang="ts">
// Copied from another project (app/components/FooterColumn.vue)
const { title } = defineProps<{ title: string }>()
</script>

<template>
  <div class="flex flex-col gap-2.5">
    <h2 class="text-xs font-semibold uppercase tracking-[0.17em] text-muted">
      {{ title }}
    </h2>
    <slot />
  </div>
</template>
