<script setup lang="ts">
// The light and dark switch, with the circle of useThemeTransition (as in another project)
const { t } = useI18n()
const {
  isDark,
  toggleTheme
} = useThemeTransition()

const label = computed(() => isDark.value
  ? t('colorMode.switchToLight')
  : t('colorMode.switchToDark'))
</script>

<template>
  <!-- The colour mode is known only in the browser -->
  <ClientOnly>
    <UTooltip :text="label">
      <UButton
        :icon="isDark ? ICONS.lightMode : ICONS.darkMode"
        :aria-label="label"
        color="neutral"
        variant="ghost"
        @click="toggleTheme"
      />
    </UTooltip>
    <template #fallback>
      <div class="size-8" />
    </template>
  </ClientOnly>
</template>
