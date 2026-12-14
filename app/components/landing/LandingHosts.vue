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
    class="bg-band"
    :title="t('home.hosts.title')"
    :description="t('home.hosts.description')"
  >
    <template #leading>
      <LandingPeaks />
    </template>

    <!--
      The link basis fixes the hosts per row (2, 3, then 5) whatever the caption width,
      and a shorter last row stays centred. The vertical padding leaves room for the raised logo.
    -->
    <UPageLogos :ui="{ logos: 'flex-wrap items-start justify-center gap-x-6 gap-y-8 py-1' }">
      <ULink
        v-for="host in hosts"
        :key="host.name"
        :to="host.url"
        :external="Boolean(host.url)"
        :target="host.url ? '_blank' : undefined"
        class="flex basis-[calc(50%-0.75rem)] flex-col items-center gap-2 transition-transform
          duration-200 ease-out hover:-translate-y-1 motion-reduce:transition-none
          sm:basis-[calc(33.333%-1rem)] lg:basis-[calc(20%-1.2rem)]"
      >
        <!-- The caption below names the host, so the logo is decorative -->
        <UColorModeImage
          v-if="host.logo && host.lightThemeLogo"
          :light="host.lightThemeLogo"
          :dark="host.logo"
          alt=""
          class="h-12 w-auto max-w-full object-contain"
        />
        <img
          v-else-if="host.logo"
          :src="host.logo"
          alt=""
          class="h-12 w-auto max-w-full object-contain"
        >
        <UIcon
          v-else
          :name="ICONS.location"
          class="size-12 text-muted"
          aria-hidden="true"
        />
        <span class="text-center text-sm text-balance text-muted xl:whitespace-pre-line">
          {{ host.label }}
        </span>
      </ULink>
    </UPageLogos>
  </UPageSection>
</template>
