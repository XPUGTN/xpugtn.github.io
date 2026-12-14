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
      // The main text colour: toned grey drowned among the bright particles
      description: 'font-medium text-default text-shadow-lg text-shadow-hero'
    }"
    :title="t('home.title')"
    :description="t('home.description')"
    :links="[
      {
        label: t('community.luma'),
        to: COMMUNITY_LINKS.luma,
        target: '_blank',
        icon: ICONS.luma,
        // The logo's orange, the one warm spot over the dark ground
        color: 'secondary'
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
      <!-- A soft dark halo behind the text: the particles dim there instead of being cut away -->
      <div
        aria-hidden="true"
        class="hero-halo pointer-events-none absolute inset-0 -z-10"
      />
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

<style scoped>
.hero-halo {
  background: radial-gradient(
    ellipse 42% 26% at 50% 58%,
    color-mix(in srgb, var(--color-hero) 85%, transparent) 30%,
    transparent
  );
}
</style>
