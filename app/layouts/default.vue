<script setup lang="ts">
import type { RouteLocationRaw } from 'vue-router'

const { t } = useI18n()
const route = useRoute()

const navigationItems = computed(() => [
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
    icon: ICONS.speakers,
    active: route.path.startsWith('/speaker')
  },
  {
    // The section sits above the footer of every page: stay on the page
    label: t('navigation.proposeTalk'),
    to: { hash: '#proponi-un-talk' },
    icon: ICONS.send,
    active: false
  }
])

// A link of the phone menu closes the menu first and goes after it is gone. Going while it is
// still open, the scroll lock that releases afterwards could put the page back where it was.
const isMenuOpen = ref(false)
const MENU_CLOSE_MILLISECONDS = 380

async function goFromMenu(to: RouteLocationRaw) {
  isMenuOpen.value = false
  await new Promise(resolve => setTimeout(resolve, MENU_CLOSE_MILLISECONDS))
  await navigateTo(to)
}
</script>

<template>
  <div>
    <UHeader
      v-model:open="isMenuOpen"
      to="/"
      mode="slideover"
      :menu="{ side: 'top' }"
      :toggle="{ variant: 'outline', color: 'neutral' }"
    >
      <template #title>
        <img
          src="/logo.svg"
          :alt="t('site.logoAlt')"
          class="size-9"
        >
        <span>{{ t('site.name') }}</span>
      </template>

      <UNavigationMenu
        :items="navigationItems"
        :aria-label="t('navigation.menu')"
      />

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
        <AppHeaderMobileMenu
          :links="navigationItems"
          @go="goFromMenu"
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
