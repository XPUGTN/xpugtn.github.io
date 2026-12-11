<script setup lang="ts">
const { t } = useI18n()

const logo = useTemplateRef<HTMLElement>('logo')

useSeoMeta({ title: () => t('site.name') })

const { data: events } = await useAsyncData('latest-events', () => {
  return queryCollection('events')
    .order('date', 'DESC')
    .limit(4)
    .all()
})
</script>

<template>
  <div>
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
          icon: ICONS.calendar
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

    <UPageSection
      :title="t('home.latestEvents')"
      :description="t('home.latestEventsDescription')"
    >
      <UBlogPosts>
        <EventCard
          v-for="event in events"
          :key="event.path"
          :event
        />
      </UBlogPosts>
      <UButton
        to="/eventi"
        :label="t('home.allEvents')"
        :trailing-icon="ICONS.arrowRight"
        color="neutral"
        variant="subtle"
        class="self-center justify-self-center"
      />
    </UPageSection>
  </div>
</template>
