<script setup lang="ts">
const { t } = useI18n()

useSeoMeta({ title: () => t('site.name') })

const { data: events } = await useAsyncData('latest-events', () => {
  return queryCollection('events')
    .order('date', 'DESC')
    .limit(3)
    .all()
})
</script>

<template>
  <div>
    <UPageHero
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
      <template #headline>
        <img
          src="/logo.svg"
          :alt="t('site.logoAlt')"
          class="mx-auto size-32"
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
        class="self-center"
      />
    </UPageSection>
  </div>
</template>
