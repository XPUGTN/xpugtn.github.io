<script setup lang="ts">
// Copied from another project (app/components/VersionBadge.vue); inherits the muted footer color like another project's the component
const { t, locale } = useI18n()

const {
  public: {
    gitCommitSha,
    gitCommitDate,
    gitCommitCount
  }
} = useRuntimeConfig()

const shortSha = gitCommitSha ? gitCommitSha.slice(0, 7) : ''

// The label depends on the current time, which differs between server render and client:
// it waits for the mount to avoid a hydration mismatch
const isMounted = useMounted()
const now = useNow({ interval: 60_000 })

const updatedLabel = computed(() => {
  if (!gitCommitDate || !isMounted.value) return ''
  const since = timeSince(gitCommitDate, now.value)
  if (!since) return ''
  if (since.unit === 'now') return t('versionBadge.updatedNow')
  return t('versionBadge.updated', { time: formatRelativeUpdate(since, locale.value) })
})

const updatedAtText = computed(() => {
  if (!gitCommitDate) return ''
  return new Intl.DateTimeFormat(locale.value, { dateStyle: 'long', timeStyle: 'short' })
    .format(new Date(gitCommitDate))
})
</script>

<template>
  <p
    v-if="shortSha || updatedLabel"
    class="font-mono"
  >
    <template v-if="gitCommitCount">
      <span>v{{ gitCommitCount }}</span>
      <span> • </span>
    </template>
    <VersionBadgeUpdate
      :short-sha="shortSha"
      :updated-label="updatedLabel"
      :updated-at-text="updatedAtText"
    />
  </p>
</template>
