<script setup lang="ts">
import { groupEventHosts } from '~/utils/eventHosts'

const { t } = useI18n()

const { data: events } = await useAsyncData('event-hosts', () => {
  return queryCollection('events')
    .select('date', 'location')
    .all()
})

const hosts = computed(() => groupEventHosts(events.value ?? []))
</script>

<template>
  <UPageSection
    v-if="hosts.length"
    :title="t('home.hosts.title')"
    :description="t('home.hosts.description')"
  >
    <UPageGrid class="lg:grid-cols-4">
      <UPageCard
        v-for="host in hosts"
        :key="host.name"
        :title="host.name"
        :description="t('home.hosts.eventCount', host.eventCount)"
        :icon="ICONS.location"
        variant="subtle"
      />
    </UPageGrid>
  </UPageSection>
</template>
