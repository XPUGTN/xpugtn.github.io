<script setup lang="ts">
const { t } = useI18n()

const logo = useTemplateRef<HTMLElement>('logo')
</script>

<template>
  <!-- Always dark, the mountains need a dark ground; as tall as the screen, like the Nuxt
    loading screen they come from -->
  <UPageHero
    class="dark flex min-h-[calc(100svh-var(--ui-header-height))] flex-col justify-center bg-hero
      text-default"
    :ui="{
      // The shadow keeps the text readable over the particles
      title: 'text-shadow-lg text-shadow-hero',
      // text-muted on the dark ground stays under the 4.5:1 AA contrast
      description: 'text-toned text-shadow-lg text-shadow-hero'
    }"
    :title="t('home.title')"
    :description="t('home.description')"
    :links="[
      {
        label: t('community.luma'),
        to: COMMUNITY_LINKS.luma,
        target: '_blank',
        icon: ICONS.luma
      },
      {
        label: t('community.telegram'),
        to: COMMUNITY_LINKS.telegram,
        target: '_blank',
        icon: ICONS.telegram,
        color: 'neutral',
        variant: 'subtle'
      }
    ]"
  >
    <template #top>
      <LandingMountainsBackground :logo />
    </template>

    <template #headline>
      <img
        ref="logo"
        src="/logo.svg"
        :alt="t('site.logoAlt')"
        class="mx-auto size-32 cursor-pointer"
      >
    </template>
  </UPageHero>
</template>
