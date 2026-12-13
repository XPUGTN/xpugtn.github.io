<script setup lang="ts">
import type { RouteLocationRaw } from 'vue-router'

// The phone menu, ported from another project's the component (as in another project): it does not
// navigate by itself, it says where to go and the header closes it first. Plain anchors, so the
// router has no click handler of its own that could go first.
defineProps<{
  links: {
    label: string
    to: RouteLocationRaw
    icon: string
    active: boolean
  }[]
}>()

const emit = defineEmits<{ go: [to: RouteLocationRaw] }>()

const { t } = useI18n()
const router = useRouter()

const hrefOf = (to: RouteLocationRaw) => router.resolve(to).href

function go(event: Event, to: RouteLocationRaw) {
  event.preventDefault()
  emit('go', to)
}
</script>

<template>
  <nav
    :aria-label="t('navigation.menu')"
    class="-mx-4 flex flex-col sm:-mx-6"
  >
    <a
      v-for="link in links"
      :key="link.label"
      :href="hrefOf(link.to)"
      :aria-current="link.active ? 'page' : undefined"
      class="flex items-center justify-between border-b border-default px-5 py-3.5
        text-[17px] font-semibold aria-[current=page]:text-primary"
      @click="go($event, link.to)"
    >
      <span class="inline-flex items-center gap-2.5">
        <UIcon
          :name="link.icon"
          class="size-5 shrink-0"
          aria-hidden="true"
        />
        {{ link.label }}
      </span>
      <UIcon
        :name="ICONS.arrowRight"
        aria-hidden="true"
      />
    </a>
  </nav>
</template>
