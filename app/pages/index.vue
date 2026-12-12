<script setup lang="ts">
const { t } = useI18n()

// The home title carries the site name itself: the template would repeat it
useHead({ titleTemplate: null })
useSeoMeta({ title: () => t('meta.homeTitle') })
</script>

<template>
  <div>
    <LandingHero />
    <LandingNextTalk />
    <LandingLatestEvents />
    <LandingHosts />
    <LandingCommunity />
  </div>
</template>
