<script setup lang="ts">
const { t } = useI18n()

const points = computed(() => [
  t('talkProposal.points.idea'),
  t('talkProposal.points.firstTime'),
  t('talkProposal.points.help')
])
</script>

<template>
  <section
    id="proponi-un-talk"
    aria-labelledby="proponi-un-talk-title"
    class="scroll-mt-24 pb-12 lg:pb-16"
  >
    <UContainer>
      <!-- A panel of its own, like the cards, so the fields read on the dark page -->
      <UPageCard
        :ui="{
          root: 'rounded-xl border-t-4 border-t-peak-orange',
          container: 'gap-8 p-6 sm:p-6 lg:grid-cols-[2fr_3fr] lg:gap-12 lg:p-10'
        }"
      >
        <div class="flex flex-col gap-4">
          <LogoPeaks class="self-start" />
          <h2
            id="proponi-un-talk-title"
            class="text-3xl font-bold text-highlighted"
          >
            {{ t('talkProposal.title') }}
          </h2>
          <p class="text-toned">
            {{ t('talkProposal.description') }}
          </p>
          <ul class="flex flex-col gap-2">
            <li
              v-for="point in points"
              :key="point"
              class="flex items-start gap-2 text-sm"
            >
              <UIcon
                :name="ICONS.check"
                class="mt-0.5 shrink-0 text-secondary"
                aria-hidden="true"
              />
              {{ point }}
            </li>
          </ul>
          <div class="mt-auto flex flex-col items-start gap-2 pt-4">
            <p class="text-sm text-muted">
              {{ t('talkProposal.telegramPrompt') }}
            </p>
            <UButton
              :to="COMMUNITY_LINKS.telegram"
              target="_blank"
              :label="t('talkProposal.telegramButton')"
              :icon="ICONS.telegram"
              color="neutral"
              variant="outline"
            />
          </div>
        </div>

        <TalkProposalForm />
      </UPageCard>
    </UContainer>
  </section>
</template>
