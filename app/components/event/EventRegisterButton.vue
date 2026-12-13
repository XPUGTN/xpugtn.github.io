<script setup lang="ts">
import type { EventsCollectionItem } from '@nuxt/content'

// Luma embed checkout button: https://help.luma.com/p/embed-luma-on-your-website
// and https://github.com/luma-team/examples. The page leaves the button out once the event ends.

const { event } = defineProps<{
  event: EventsCollectionItem
}>()

const { t } = useI18n()

const isMounted = useMounted()
const isCheckout = computed(() => isMounted.value && !!event.luma)

function initCheckout() {
  window.luma?.initCheckout()
}

// Only this page loads the script, and only once the button is a checkout one
useHead({
  script: computed(() => isCheckout.value
    ? [{
        id: 'luma-checkout',
        src: 'https://embed.lu.ma/checkout-button.js',
        // Safe to call more than once, per the Luma docs
        onload: initCheckout
      }]
    : [])
})
</script>

<template>
  <UButton
    v-if="event.luma"
    :to="event.luma.url"
    target="_blank"
    :label="t('event.register')"
    :icon="ICONS.ticket"
    size="lg"
    :data-luma-action="isCheckout ? 'checkout' : undefined"
    :data-luma-event-id="isCheckout ? event.luma.eventId : undefined"
  />
</template>
