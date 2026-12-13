<script setup lang="ts">
const { t } = useI18n()
const route = useRoute()

const { data: event } = await useAsyncData(route.path, () => {
  return queryCollection('events').path(route.path).first()
})

if (!event.value) {
  throw createError({
    status: 404,
    fatal: true
  })
}

// The static page goes by the moment it was built until the visitor's clock takes over
const buildTime = useState('build-time', () => Date.now())
const isMounted = useMounted()
const isRegistrationOpen = computed(() => {
  if (!event.value?.luma) return false
  const now = new Date(isMounted.value ? Date.now() : buildTime.value)
  return !hasEventEnded(event.value, now)
})

const site = useSiteConfig()
useSeoMeta({
  title: () => event.value?.title,
  description: () => event.value?.description,
  ogImage: () => shareImageUrl(event.value?.cover, site.url)
})

const structuredData = eventStructuredData(event.value, site.url)
if (structuredData) {
  useSchemaOrg([defineEvent(structuredData)])
}
</script>

<template>
  <UContainer v-if="event">
    <UPage>
      <UPageHeader :title="event.title">
        <template #headline>
          <UButton
            to="/eventi"
            :label="t('event.back')"
            :icon="ICONS.arrowLeft"
            color="neutral"
            variant="link"
            class="px-0"
          />
        </template>

        <template #description>
          <EventMeta :event />
        </template>

        <template
          v-if="isRegistrationOpen"
          #links
        >
          <EventRegisterButton :event />
        </template>
      </UPageHeader>

      <UPageBody>
        <div class="grid gap-10 lg:grid-cols-[2fr_1fr]">
          <!-- The prose margin of the first paragraph would push the text below the cover -->
          <ContentRenderer
            :value="event"
            class="*:first:mt-0"
          />

          <aside class="flex flex-col gap-6">
            <img
              :src="eventCover(event.cover)"
              :alt="event.title"
              :style="{ viewTransitionName: eventCoverTransitionName(event.path) }"
              :class="[
                'aspect-video w-full max-w-sm rounded-lg lg:max-w-none',
                '[view-transition-class:event-cover]',
                hasFallbackCover(event.cover) ? FALLBACK_COVER_CLASS : 'object-cover'
              ]"
            >

            <EventSpeakers :event />

            <EventMaterials :event />
          </aside>
        </div>
      </UPageBody>
    </UPage>
  </UContainer>
</template>
