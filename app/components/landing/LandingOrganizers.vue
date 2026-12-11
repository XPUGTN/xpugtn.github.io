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
    <h3 class="text-sm font-medium text-muted">
      {{ t('home.community.organizers') }}
    </h3>
    <ul class="flex flex-wrap justify-center gap-x-8 gap-y-4">
      <li
        v-for="organizer in sortedOrganizers"
        :key="organizer.id"
      >
        <UUser
          :name="organizer.name"
          :avatar="{
            src: organizer.photo ?? undefined,
            alt: organizer.name
          }"
          :to="organizer.speaker ? `/speaker#${organizer.speaker}` : undefined"
          size="xl"
        />
      </li>
    </ul>
  </div>
</template>
