<script setup lang="ts">
// Adapted from another project (app/components/AppFooter.vue); dark surface from another project (app/components/site/footer/the component)
const { t } = useI18n()
// Build year first so SSR and hydration match, the visitor's year after mount
const currentYear = ref(new Date().getFullYear())

onMounted(() => {
  currentYear.value = new Date().getFullYear()
})
</script>

<template>
  <UFooter
    :ui="{
      root: 'bg-footer text-footer-text',
      // UFooter always renders an empty container that would add extra height
      container: 'hidden lg:hidden',
      top: 'py-6  lg:pt-8 lg:pb-7'
    }"
  >
    <template #top>
      <UContainer class="flex flex-col gap-6 lg:gap-8">
        <div class="grid gap-7 md:grid-cols-2 lg:grid-cols-3 lg:gap-x-10">
          <div class="flex flex-col gap-3.5">
            <img
              src="/logo.svg"
              :alt="t('site.logoAlt')"
              width="267"
              height="267"
              loading="lazy"
              decoding="async"
              class="size-12 self-start lg:size-16"
            >
            <p class="text-balance text-[15px] leading-relaxed">
              {{ t('footer.tagline') }}
            </p>
          </div>

          <FooterColumn :title="t('footer.communityTitle')">
            <ul class="flex flex-col gap-2">
              <li>
                <FooterEntry
                  :icon="ICONS.telegram"
                  :to="COMMUNITY_LINKS.telegram"
                  target="_blank"
                >
                  {{ t('community.telegram') }}
                </FooterEntry>
              </li>
              <li>
                <FooterEntry
                  :icon="ICONS.luma"
                  :to="COMMUNITY_LINKS.luma"
                  target="_blank"
                >
                  {{ t('community.luma') }}
                </FooterEntry>
              </li>
              <li>
                <FooterEntry
                  :icon="ICONS.github"
                  :to="COMMUNITY_LINKS.repository"
                  target="_blank"
                >
                  {{ t('footer.repository') }}
                </FooterEntry>
              </li>
            </ul>
          </FooterColumn>

          <FooterColumn :title="t('footer.siteTitle')">
            <ul class="flex flex-col gap-2">
              <li>
                <FooterEntry
                  :icon="ICONS.home"
                  to="/"
                >
                  {{ t('home.latestEvents') }}
                </FooterEntry>
              </li>
              <li>
                <FooterEntry
                  :icon="ICONS.calendar"
                  to="/eventi"
                >
                  {{ t('events.title') }}
                </FooterEntry>
              </li>
              <li>
                <FooterEntry
                  :icon="ICONS.speakers"
                  to="/speaker"
                >
                  {{ t('speakers.title') }}
                </FooterEntry>
              </li>
            </ul>
          </FooterColumn>
        </div>

        <div
          class="flex flex-col gap-2 border-t border-footer-line pt-5 text-[13px] text-footer-muted
            lg:flex-row lg:justify-between"
        >
          <p>{{ t('footer.copyright', { year: currentYear }) }}</p>
          <VersionBadge />
        </div>
      </UContainer>
    </template>
  </UFooter>
</template>
