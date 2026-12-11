<script setup lang="ts">
import {
  groupEventHosts,
  joinHostDetails
} from '~/utils/eventHosts'

const { t } = useI18n()

const { data: events } = await useAsyncData('event-hosts', () => {
  return queryCollection('events')
    .select('date', 'location')
    .all()
})

const { data: hostDetails } = await useAsyncData('host-details', () => {
  return queryCollection('hosts').all()
})

const hosts = computed(() => {
  return joinHostDetails(
    groupEventHosts(events.value ?? []),
    hostDetails.value ?? []
  )
})
</script>

<template>
  <UPageSection
    v-if="hosts.length"
    :title="t('home.hosts.title')"
    :description="t('home.hosts.description')"
  >
    <UPageLogos :ui="{ logos: 'flex-wrap items-start justify-center gap-x-12 gap-y-8' }">
      <ULink
        v-for="host in hosts"
        :key="host.name"
        :to="host.url"
        :external="Boolean(host.url)"
        :target="host.url ? '_blank' : undefined"
        class="flex flex-col items-center gap-2"
      >
        <!-- The caption below names the host, so the logo is decorative -->
        <template v-if="host.logo && host.lightThemeLogo">
          <!-- Swapped in CSS by the color mode class, so SSR and hydration match -->
          <img
            :src="host.lightThemeLogo"
            alt=""
            class="h-12 w-auto object-contain dark:hidden"
          >
          <img
            :src="host.logo"
            alt=""
            class="hidden h-12 w-auto object-contain dark:block"
          >
        </template>
        <img
          v-else-if="host.logo"
          :src="host.logo"
          alt=""
          class="h-12 w-auto object-contain"
        >
        <UIcon
          v-else
          :name="ICONS.location"
          class="size-12 text-muted"
          aria-hidden="true"
        />
        <span class="text-center text-sm whitespace-pre-line text-muted">
          {{ host.label }}
        </span>
      </ULink>
    </UPageLogos>
  </UPageSection>
</template>
