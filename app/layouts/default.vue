<script setup lang="ts">
const { t } = useI18n()
</script>

<template>
  <div>
    <UHeader to="/">
      <template #title>
        <img
          src="/logo.svg"
          :alt="t('site.logoAlt')"
          class="size-9"
        >
        <span>{{ t('site.name') }}</span>
      </template>

      <template #right>
        <UTooltip :text="t('community.telegram')">
          <UButton
            :to="COMMUNITY_LINKS.telegram"
            target="_blank"
            :icon="ICONS.telegram"
            :aria-label="t('community.telegram')"
            color="neutral"
            variant="ghost"
          />
        </UTooltip>
        <UColorModeButton />
      </template>
    </UHeader>

    <UMain>
      <slot />
    </UMain>

    <UFooter>
      <template #left>
        <p class="text-sm text-muted">
          © {{ new Date().getFullYear() }} {{ t('site.name') }}
        </p>
      </template>
    </UFooter>
  </div>
</template>
