<script setup lang="ts">
import type { TabsItem } from '@nuxt/ui'

// The archive's toolbar: a search over titles, topics and speakers, and the format tabs

const search = defineModel<string>('search', { required: true })
const format = defineModel<EventFormatFilter>('format', { required: true })

const { t } = useI18n()

const formatItems = computed<TabsItem[]>(() => [
  {
    label: t('events.allFormats'),
    value: 'all'
  },
  {
    label: t('event.format.talk'),
    value: 'talk',
    icon: EVENT_FORMAT_STYLES.talk.icon
  },
  {
    label: t('event.format.coding-dojo'),
    value: 'coding-dojo',
    icon: EVENT_FORMAT_STYLES['coding-dojo'].icon
  }
])
</script>

<template>
  <div class="flex flex-wrap items-center gap-3">
    <UInput
      v-model="search"
      :icon="ICONS.search"
      :placeholder="t('events.search')"
      :aria-label="t('events.search')"
      class="w-full sm:w-80"
    >
      <!-- Always there, disabled when empty: nothing moves while typing -->
      <template #trailing>
        <UButton
          :icon="ICONS.close"
          :aria-label="t('events.clearSearch')"
          :disabled="!search"
          color="neutral"
          variant="link"
          size="sm"
          @click="search = ''"
        />
      </template>
    </UInput>

    <UTabs
      v-model="format"
      :items="formatItems"
      :content="false"
      :aria-label="t('events.formatFilter')"
      role="group"
      size="sm"
    />
  </div>
</template>
