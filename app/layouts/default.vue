<script setup lang="ts">
import type { NavigationMenuItem } from '@nuxt/ui'

const { t } = useI18n()
const route = useRoute()

const navigationItems = computed<NavigationMenuItem[]>(() => [
  {
    label: t('navigation.events'),
    to: '/eventi',
    icon: ICONS.calendar,
    // The event pages count as the archive too
    active: route.path.startsWith('/eventi')
  },
  {
    label: t('navigation.speakers'),
    to: '/speaker',
    icon: ICONS.speakers
  },
  {
    // The section sits above the footer of every page: stay on the page
    label: t('navigation.proposeTalk'),
    to: { hash: '#proponi-un-talk' },
    icon: ICONS.send,
    active: false
  }
])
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

      <UNavigationMenu :items="navigationItems" />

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
        <ColorModeSwitch />
      </template>

      <template #body>
        <UNavigationMenu
          :items="navigationItems"
          orientation="vertical"
          class="-mx-2.5"
        />
      </template>
    </UHeader>

    <UMain>
      <slot />
    </UMain>

    <TalkProposalSection />

    <AppFooter />
  </div>
</template>
