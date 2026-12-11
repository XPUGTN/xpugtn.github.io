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

const { data: speakers } = await useAsyncData(`${route.path}-speakers`, () => {
  const stems = event.value?.speakers.map(speaker => `speakers/${speaker}`) ?? []
  return stems.length
    ? queryCollection('speakers').where('stem', 'IN', stems).all()
    : Promise.resolve([])
})

const site = useSiteConfig()
const calendarEvent = computed(() => event.value && {
  title: event.value.title,
  description: event.value.description,
  date: event.value.date,
  endDate: event.value.endDate,
  location: event.value.location,
  url: new URL(event.value.path, site.url).href
})
const mapsUrl = computed(() => googleMapsUrl(event.value?.location))

useSeoMeta({
  title: () => event.value?.title,
  description: () => event.value?.description
})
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
          <EventFormatBadge
            :format="event.format"
            class="mb-3"
          />
          <ul class="flex flex-col gap-2 text-muted">
            <li v-if="calendarEvent">
              <EventCalendarDate :event="calendarEvent" />
            </li>
            <li v-if="event.location && mapsUrl">
              <UTooltip :text="t('event.openInMaps')">
                <UButton
                  :to="mapsUrl"
                  target="_blank"
                  :icon="ICONS.location"
                  color="neutral"
                  variant="link"
                  class="items-start px-0 text-left text-muted"
                  :ui="{ leadingIcon: 'mt-0.5' }"
                >
                  <span class="flex flex-wrap gap-x-1.5">
                    <strong v-if="event.location.name">{{ event.location.name }}</strong>
                    <template v-if="event.location.address">{{ event.location.address }}</template>
                  </span>
                </UButton>
              </UTooltip>
            </li>
          </ul>
        </template>

        <template
          v-if="event.luma"
          #links
        >
          <UButton
            :to="event.luma.url"
            target="_blank"
            :label="t('event.register')"
            :icon="ICONS.ticket"
            size="lg"
          />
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
                'aspect-square w-full max-w-sm rounded-lg lg:max-w-none object-cover',
                '[view-transition-class:event-cover]',
                hasFallbackCover(event.cover) && FALLBACK_COVER_CLASS
              ]"
            >

            <section
              v-if="speakers?.length"
              class="flex flex-col gap-4"
            >
              <h2 class="text-lg font-semibold">
                {{ t('event.speakers') }}
              </h2>
              <div
                v-for="speaker in speakers"
                :key="speaker.stem"
                class="flex flex-col gap-1"
              >
                <UButton
                  :to="`/speaker#${speakerSlug(speaker.stem)}`"
                  :label="speaker.name"
                  color="neutral"
                  variant="link"
                  class="self-start px-0 font-medium"
                />
                <p
                  v-if="speaker.role"
                  class="text-sm text-muted"
                >
                  {{ speaker.role }}
                </p>
                <p
                  v-if="speaker.bio"
                  class="text-sm text-toned"
                >
                  {{ speaker.bio }}
                </p>
              </div>
            </section>
          </aside>
        </div>
      </UPageBody>
    </UPage>
  </UContainer>
</template>
