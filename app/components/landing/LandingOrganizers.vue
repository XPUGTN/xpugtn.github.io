<script setup lang="ts">
import { sortOrganizersBySurname } from '~/utils/organizers'

const { t } = useI18n()

const { data: organizers } = await useAsyncData('organizers', () => {
  return queryCollection('organizers').all()
})

const sortedOrganizers = computed(() => sortOrganizersBySurname(organizers.value ?? []))
</script>

<template>
  <div
    v-if="sortedOrganizers.length"
    class="flex flex-col items-center gap-4"
  >
    <h3 class="text-lg font-semibold text-highlighted">
      {{ t('home.community.organizers') }}
    </h3>
    <ul class="flex flex-wrap justify-center gap-x-12 gap-y-8">
      <li
        v-for="organizer in sortedOrganizers"
        :key="organizer.id"
      >
        <!-- 3xl is the largest UUser size (48px): the avatar class enlarges the photo -->
        <UUser
          :name="organizer.name"
          :avatar="{
            src: organizer.photo ?? undefined,
            alt: organizer.name,
            class: 'size-24 text-3xl'
          }"
          :to="organizer.speaker ? `/speaker#${organizer.speaker}` : undefined"
          :ui="{ name: 'text-highlighted' }"
          orientation="vertical"
          size="3xl"
        />
      </li>
    </ul>
  </div>
</template>
