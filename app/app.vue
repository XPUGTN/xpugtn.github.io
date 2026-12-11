<script setup lang="ts">
import { it } from '@nuxt/ui/locale'

const { t } = useI18n()

// @nuxtjs/i18n only computes the lang attribute: useHead writes it on <html>
const i18nHead = useLocaleHead()
useHead(() => ({ htmlAttrs: { lang: i18nHead.value.htmlAttrs?.lang } }))

useSeoMeta({ description: () => t('meta.description') })
</script>

<template>
  <UApp :locale="it">
    <NuxtLayout>
      <NuxtPage />
    </NuxtLayout>
  </UApp>
</template>
