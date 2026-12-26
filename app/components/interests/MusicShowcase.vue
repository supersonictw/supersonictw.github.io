<script setup lang="ts">
const { messages } = useSiteLocale()

const deck = computed(() => messages.value.interests.musicDeck)
const activeTrackId = ref('hoshifuru-umi')
const previewOpen = ref(false)

const activeTrack = computed(() => {
  return deck.value.tracks.find((t) => t.id === activeTrackId.value) ?? deck.value.tracks[0]!
})

const safeEmbedUrl = computed(() => {
  const id = activeTrack.value.youtubeId
  if (!id || !/^[A-Za-z0-9_-]{11}$/.test(id)) {
    return null
  }
  return `https://www.youtube-nocookie.com/embed/${id}`
})

function selectTrack(id: string) {
  if (activeTrackId.value === id) return
  activeTrackId.value = id
  const next = deck.value.tracks.find((t) => t.id === id)
  if (!next?.youtubeId) {
    previewOpen.value = false
  }
}

const eqBars = [
  { id: 1, dur: '0.78s', delay: '0s' },
  { id: 2, dur: '0.96s', delay: '0.18s' },
  { id: 3, dur: '0.68s', delay: '0.32s' },
  { id: 4, dur: '0.88s', delay: '0.12s' }
]
</script>

<template>
  <section class="space-y-5">
    <div class="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-default">
      <div class="flex items-center gap-3">
        <span
          class="inline-flex items-center justify-center size-9 rounded-md border text-error border-error/30 bg-error/10"
        >
          <UIcon name="i-lucide-music" class="size-4.5" />
        </span>
        <h2 class="font-stage text-xl sm:text-2xl font-bold tracking-[0.12em] text-highlighted">
          {{ deck.title }}
        </h2>
      </div>
      <span class="text-xs text-muted">{{ deck.playingHint }}</span>
    </div>

    <div class="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
      <div
        class="lg:col-span-5 relative flex flex-col justify-between bg-elevated/85 border border-default p-6"
      >
        <div class="absolute top-0 inset-x-0 h-[2px] tsukuyomi-hairline" aria-hidden="true" />

        <div class="flex flex-col sm:flex-row lg:flex-col xl:flex-row items-center gap-5">
          <div class="relative shrink-0 size-28 sm:size-32 flex items-center justify-center">
            <svg
              viewBox="0 0 120 120"
              class="animate-vinyl-spin size-full drop-shadow-md"
              aria-hidden="true"
            >
              <defs>
                <radialGradient id="vinyl-body" cx="50%" cy="50%" r="50%">
                  <stop offset="0%" stop-color="#222d54" />
                  <stop offset="68%" stop-color="#111833" />
                  <stop offset="100%" stop-color="#0b1022" />
                </radialGradient>
                <linearGradient id="vinyl-sheen" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stop-color="#9dc2fc" stop-opacity="0.45" />
                  <stop offset="50%" stop-color="#be8af1" stop-opacity="0.12" />
                  <stop offset="100%" stop-color="#d94c63" stop-opacity="0.32" />
                </linearGradient>
                <linearGradient id="vinyl-label" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stop-color="#7da5f8" />
                  <stop offset="60%" stop-color="#a564e4" />
                  <stop offset="100%" stop-color="#d94c63" />
                </linearGradient>
              </defs>

              <circle cx="60" cy="60" r="57" fill="url(#vinyl-body)" stroke="#9dc2fc" stroke-opacity="0.35" stroke-width="1.2" />
              <circle cx="60" cy="60" r="52" fill="none" stroke="url(#vinyl-sheen)" stroke-width="6" />
              <circle cx="60" cy="60" r="44" fill="none" stroke="#9dc2fc" stroke-opacity="0.16" stroke-width="0.9" />
              <circle cx="60" cy="60" r="36" fill="none" stroke="#9dc2fc" stroke-opacity="0.16" stroke-width="0.9" />
              <circle cx="60" cy="60" r="28" fill="none" stroke="#be8af1" stroke-opacity="0.22" stroke-width="0.9" />

              <circle cx="60" cy="60" r="20" fill="url(#vinyl-label)" />
              <path
                d="M64 49 A11 11 0 1 0 64 71 A8.5 8.5 0 1 1 64 49 Z"
                fill="#fffdf9"
                fill-opacity="0.9"
              />
              <circle cx="60" cy="60" r="4" fill="#0b1022" stroke="#fffdf9" stroke-width="1" />
            </svg>
          </div>

          <div class="min-w-0 flex-1 text-center sm:text-left lg:text-center xl:text-left">
            <UBadge
              :label="activeTrack.badge"
              color="error"
              variant="subtle"
              size="sm"
              class="rounded-full font-stage mb-2"
            />
            <h3 class="font-stage text-xl font-bold tracking-wide text-highlighted">
              {{ activeTrack.title }}
            </h3>
            <p class="mt-1 text-xs font-medium tracking-wider text-primary">
              {{ activeTrack.artist }}
            </p>
            <p class="mt-3 text-sm text-toned leading-relaxed">
              {{ activeTrack.detail }}
            </p>
          </div>
        </div>

        <div class="mt-5 pt-4 border-t border-muted flex flex-wrap items-center justify-between gap-3">
          <div class="flex flex-wrap gap-1.5">
            <UBadge
              v-for="tag in activeTrack.tags"
              :key="tag"
              :label="tag"
              color="neutral"
              variant="subtle"
              size="sm"
              class="text-[11px]"
            />
          </div>

          <UButton
            v-if="safeEmbedUrl"
            :icon="previewOpen ? 'i-lucide-chevron-up' : 'i-lucide-play'"
            :label="previewOpen ? deck.previewClose : deck.previewOpen"
            size="xs"
            color="primary"
            variant="soft"
            class="font-stage"
            @click="previewOpen = !previewOpen"
          />
        </div>

        <div
          v-if="previewOpen && safeEmbedUrl"
          class="mt-4 overflow-hidden rounded-md border border-default bg-muted/40"
        >
          <div class="aspect-video w-full">
            <iframe
              :key="safeEmbedUrl"
              :src="safeEmbedUrl"
              :title="activeTrack.title"
              class="size-full border-0"
              loading="lazy"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              referrerpolicy="strict-origin-when-cross-origin"
              allowfullscreen
            />
          </div>
        </div>
      </div>

      <div class="lg:col-span-7 flex flex-col gap-3">
        <button
          v-for="(track, index) in deck.tracks"
          :key="track.id"
          type="button"
          class="group relative flex items-center justify-between gap-4 text-left bg-elevated/80 border p-4 sm:px-5 transition-all duration-200 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"
          :class="
            track.id === activeTrack.id
              ? 'border-accented bg-elevated shadow-sm'
              : 'border-default hover:border-accented/70'
          "
          :aria-pressed="track.id === activeTrack.id"
          @click="selectTrack(track.id)"
        >
          <span
            v-if="track.id === activeTrack.id"
            class="absolute left-0 inset-y-0 w-[3px] bg-error"
            aria-hidden="true"
          />

          <div class="flex items-center gap-3.5 min-w-0">
            <span
              class="font-mono text-xs tabular-nums shrink-0 w-6 text-center"
              :class="track.id === activeTrack.id ? 'text-error font-semibold' : 'text-muted'"
            >
              {{ String(index + 1).padStart(2, '0') }}
            </span>

            <div class="min-w-0">
              <div class="flex flex-wrap items-center gap-2">
                <span class="font-stage text-base font-bold text-highlighted truncate">
                  {{ track.title }}
                </span>
                <UBadge
                  v-if="track.youtubeId"
                  label="MV"
                  color="primary"
                  variant="subtle"
                  size="xs"
                  class="rounded-full text-[10px]"
                />
              </div>
              <p class="mt-0.5 text-xs text-muted truncate">
                {{ track.artist }} · {{ track.badge }}
              </p>
            </div>
          </div>

          <div class="shrink-0 flex items-end gap-1 h-5 w-8 justify-end" aria-hidden="true">
            <template v-if="track.id === activeTrack.id">
              <span
                v-for="bar in eqBars"
                :key="bar.id"
                class="animate-eq-bar w-[3px] h-full rounded-full bg-error"
                :style="{
                  '--eq-dur': bar.dur,
                  animationDelay: bar.delay
                }"
              />
            </template>
            <UIcon
              v-else
              name="i-lucide-disc-3"
              class="size-4 text-muted/60 group-hover:text-primary transition-colors"
            />
          </div>
        </button>
      </div>
    </div>
  </section>
</template>
