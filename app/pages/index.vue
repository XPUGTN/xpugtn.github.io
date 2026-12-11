<script setup lang="ts">
const { t } = useI18n()

useSeoMeta({ title: () => t('site.name') })
</script>

<template>
  <div>
    <LandingHero />
    <LandingLatestEvents />
    <LandingHosts />
  </div>
</template>
