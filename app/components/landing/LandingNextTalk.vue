<script setup lang="ts">
const { t } = useI18n()
</script>

<template>
  <!-- Placeholder data until the January 2027 talk is announced -->
  <UPageSection
    class="bg-band"
    orientation="horizontal"
    :headline="t('home.nextTalk.headline')"
    :title="t('home.nextTalk.title')"
    :description="t('home.nextTalk.description')"
    :links="[
      {
        label: t('event.register'),
        icon: ICONS.luma,
        disabled: true
      }
    ]"
  >
    <template #leading>
      <LandingPeaks />
    </template>

    <template #body>
      <div class="flex flex-col items-start gap-4">
        <ul class="flex flex-col gap-2 text-muted">
          <li class="flex items-center gap-1.5">
            <UIcon
              :name="ICONS.calendar"
              class="size-5 shrink-0"
              aria-hidden="true"
            />
            {{ t('home.nextTalk.date') }}
          </li>
          <li class="flex items-center gap-1.5">
            <UIcon
              :name="ICONS.location"
              class="size-5 shrink-0"
              aria-hidden="true"
            />
            {{ t('home.nextTalk.location') }}
          </li>
        </ul>

        <UUser
          :name="t('home.nextTalk.speaker')"
          :description="t('home.nextTalk.speakerRole')"
          :avatar="{ icon: ICONS.speakers }"
          size="xl"
        />
      </div>
    </template>

    <!-- 16:9, like the graphics of the past talks -->
    <div
      class="flex aspect-video w-full flex-col items-center justify-center gap-2 rounded-lg border
        border-dashed border-accented bg-elevated/50 text-muted"
    >
      <UIcon
        :name="ICONS.image"
        class="size-10"
        aria-hidden="true"
      />
      {{ t('home.nextTalk.poster') }}
    </div>
  </UPageSection>
</template>
