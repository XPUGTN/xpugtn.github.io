<script setup lang="ts">
const { t } = useI18n()
</script>

<template>
  <div>
    <UHeader to="/">
      <template #title>
        {{ t('site.name') }}
      </template>

      <template #right>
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
