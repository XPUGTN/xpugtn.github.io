<script setup lang="ts">
import type {
  EventsCollectionItem,
  SpeakersCollectionItem
} from '@nuxt/content'

const {
  speaker, events
} = defineProps<{
  speaker: SpeakersCollectionItem
  /** The events where the speaker spoke */
  events: EventsCollectionItem[]
}>()

const { t } = useI18n()

/** Profile links keyed by network; networks without an icon are skipped */
const LINK_ICONS: Record<string, string> = {
  linkedin: ICONS.linkedin,
  github: ICONS.github,
  website: ICONS.website
}

const links = computed(() => Object.entries(speaker.links ?? {})
  .filter(([network]) => network in LINK_ICONS)
  .map(([network, url]) => ({
    network,
    url,
    icon: LINK_ICONS[network]
  })))
</script>

<template>
  <UPageCard
    :id="speakerSlug(speaker.stem)"
    class="scroll-mt-24"
    :ui="{ wrapper: 'w-full', body: 'flex w-full flex-col gap-4' }"
  >
    <template #body>
      <UUser
        :avatar="{
          src: speaker.photo ?? undefined,
          alt: speaker.name
        }"
        :ui="{ wrapper: 'min-w-0' }"
        size="xl"
        class="gap-4"
      >
        <!-- The default slot: UUser wraps its `name` in a <p>, which can't hold a heading -->
        <h2 class="text-lg font-semibold">
          {{ speaker.name }}
        </h2>
        <p
          v-if="speaker.role"
          class="text-sm text-muted"
        >
          {{ speaker.role }}
        </p>
      </UUser>

      <div
        v-if="events.length"
        class="flex flex-col gap-1"
      >
        <h3 class="text-sm font-medium">
          {{ t('speakers.talks') }}
        </h3>
        <ul class="flex flex-col">
          <li
            v-for="event in events"
            :key="event.path"
          >
            <UButton
              :to="event.path"
              :icon="EVENT_FORMAT_STYLES[event.format].icon"
              variant="link"
              class="items-start px-0 text-left"
              :ui="{ leadingIcon: 'size-4 mt-0.5' }"
            >
              <span>
                {{ event.title }}
                <span class="text-muted">· {{ formatEventDay(event.date) }}</span>
              </span>
            </UButton>
          </li>
        </ul>
      </div>

      <p
        v-if="speaker.bio"
        class="text-sm text-toned"
      >
        {{ speaker.bio }}
      </p>

      <ul
        v-if="links.length"
        class="flex gap-1"
      >
        <li
          v-for="link in links"
          :key="link.network"
        >
          <UTooltip :text="t(`speakers.links.${link.network}`)">
            <UButton
              :to="link.url"
              target="_blank"
              :icon="link.icon"
              :aria-label="t(`speakers.links.${link.network}`)"
              color="neutral"
              variant="ghost"
            />
          </UTooltip>
        </li>
      </ul>
    </template>
  </UPageCard>
</template>
