<script setup lang="ts">
// Copied from another project (app/components/FooterEntry.vue); colors from another project (the component)
const { icon, to, target } = defineProps<{
  icon: string
  /** Without a destination the entry is plain text */
  to?: string
  target?: string
}>()
</script>

<template>
  <p class="flex items-start gap-3 text-[15px] text-footer-heading">
    <!-- Icon box as tall as a text line: every row starts its text at the same x -->
    <span class="flex size-6 shrink-0 items-center justify-center text-footer-heading">
      <UIcon
        :name="icon"
        class="size-4.5"
        aria-hidden="true"
      />
    </span>
    <UButton
      v-if="to"
      :to="to"
      :target="target"
      :rel="target ? 'noopener' : undefined"
      color="neutral"
      variant="link"
      class="h-auto p-0 text-[15px] font-normal text-footer-heading hover:text-primary hover:underline"
    >
      <slot />
    </UButton>
    <span v-else>
      <slot />
    </span>
  </p>
</template>
