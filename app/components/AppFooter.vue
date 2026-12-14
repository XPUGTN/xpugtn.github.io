<script setup lang="ts">
import type { FooterColumn } from '@nuxt/ui'

const { t } = useI18n()
// Build year first so SSR and hydration match, the visitor's year after mount
const currentYear = ref(new Date().getFullYear())

onMounted(() => {
  currentYear.value = new Date().getFullYear()
})

const columns = computed<FooterColumn[]>(() => [
  {
    label: t('footer.communityTitle'),
    children: [
      {
        label: t('community.telegram'),
        icon: ICONS.telegram,
        to: COMMUNITY_LINKS.telegram,
        target: '_blank'
      },
      {
        label: t('community.luma'),
        icon: ICONS.luma,
        to: COMMUNITY_LINKS.luma,
        target: '_blank'
      },
      {
        label: t('footer.repository'),
        icon: ICONS.github,
        to: COMMUNITY_LINKS.repository,
        target: '_blank'
      }
    ]
  },
  {
    label: t('footer.siteTitle'),
    children: [
      {
        label: t('home.latestEvents'),
        icon: ICONS.home,
        to: '/'
      },
      {
        label: t('events.title'),
        icon: ICONS.calendar,
        to: '/eventi'
      },
      {
        label: t('speakers.title'),
        icon: ICONS.speakers,
        to: '/speaker'
      }
    ]
  }
])
</script>

<template>
  <UFooter
    :ui="{
      root: 'relative bg-footer text-footer-text',
      // UFooter always renders an empty container that would add extra height
      container: 'hidden lg:hidden',
      top: 'py-6  lg:pt-8 lg:pb-7'
    }"
  >
    <template #top>
      <!-- The logo's four colors, edge to edge -->
      <div
        aria-hidden="true"
        class="absolute inset-x-0 top-0 grid h-1.5 grid-cols-4"
      >
        <span class="bg-teal-400" />
        <span class="bg-peak-orange" />
        <span class="bg-peak-coral" />
        <span class="bg-peak-red" />
      </div>

      <UContainer class="flex flex-col gap-6 lg:gap-8">
        <!-- `contents` puts each column in the same grid as the logo -->
        <UFooterColumns
          :aria-label="t('footer.navigationLabel')"
          :columns="columns"
          :as="{ label: 'h2' }"
          :ui="{
            root: 'grid gap-7 md:grid-cols-2 lg:grid-cols-3 lg:gap-x-10 xl:gap-x-10 xl:gap-y-7',
            left: 'mb-0',
            center: 'contents lg:contents',
            label: 'font-mono text-xs uppercase tracking-[0.17em] text-footer-muted',
            list: 'mt-2.5 space-y-2',
            link: `gap-3 text-[15px] font-normal text-footer-heading
              hover:text-primary hover:underline`,
            linkLeadingIcon: 'mx-0.75 size-4.5',
            linkLabelExternalIcon: 'hidden'
          }"
        >
          <template #left>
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
          </template>
        </UFooterColumns>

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
