<script setup lang="ts">
const { t } = useI18n()

const links = computed(() => [
  {
    key: 'telegram',
    to: COMMUNITY_LINKS.telegram,
    icon: ICONS.telegram
  },
  {
    key: 'luma',
    to: COMMUNITY_LINKS.luma,
    icon: ICONS.luma
  },
  {
    key: 'repository',
    to: COMMUNITY_LINKS.repository,
    icon: ICONS.github
  }
])
</script>

<template>
  <UPageSection
    :title="t('home.community.title')"
    :description="t('home.community.description')"
  >
    <template #leading>
      <LandingPeaks />
    </template>

    <UPageGrid class="lg:grid-cols-3">
      <UPageCard
        v-for="link in links"
        :key="link.key"
        :to="link.to"
        target="_blank"
        :icon="link.icon"
        :title="t(`home.community.${link.key}.title`)"
        :description="t(`home.community.${link.key}.description`)"
        variant="subtle"
      />
    </UPageGrid>
  </UPageSection>
</template>
