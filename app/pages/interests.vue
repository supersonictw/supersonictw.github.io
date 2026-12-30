<script setup lang="ts">
const { messages } = useSiteLocale()

useHead(() => ({
  title: `${messages.value.interests.heading} - ${messages.value.fullName}`
}))

type InterestFilterKey = 'all' | 'cute' | 'anime' | 'games' | 'music' | 'art'

const activeCategory = ref<InterestFilterKey>('all')
const motionPaused = ref(false)

const animeCategory = computed(() =>
  messages.value.interests.categories.find((c) => c.key === 'anime')
)
const gamesCategory = computed(() =>
  messages.value.interests.categories.find((c) => c.key === 'games')
)
const artCategory = computed(() =>
  messages.value.interests.categories.find((c) => c.key === 'art')
)

const showCute = computed(
  () => activeCategory.value === 'all' || activeCategory.value === 'cute'
)
const showAnime = computed(
  () => activeCategory.value === 'all' || activeCategory.value === 'anime'
)
const showGames = computed(
  () => activeCategory.value === 'all' || activeCategory.value === 'games'
)
const showMusic = computed(
  () => activeCategory.value === 'all' || activeCategory.value === 'music'
)
const showArt = computed(
  () => activeCategory.value === 'all' || activeCategory.value === 'art'
)

const topCategories = computed(() => {
  const list = []
  if (showAnime.value && animeCategory.value) list.push(animeCategory.value)
  if (showGames.value && gamesCategory.value) list.push(gamesCategory.value)
  return list
})

const filterButtons = computed(() => [
  { key: 'all' as const, label: messages.value.interests.filterAll, icon: undefined },
  { key: 'cute' as const, label: messages.value.interests.filterCute, icon: 'i-lucide-heart' },
  ...(animeCategory.value
    ? [{ key: 'anime' as const, label: animeCategory.value.label, icon: animeCategory.value.icon }]
    : []),
  ...(gamesCategory.value
    ? [{ key: 'games' as const, label: gamesCategory.value.label, icon: gamesCategory.value.icon }]
    : []),
  { key: 'music' as const, label: messages.value.interests.filterMusic, icon: 'i-lucide-music' },
  ...(artCategory.value
    ? [{ key: 'art' as const, label: artCategory.value.label, icon: artCategory.value.icon }]
    : [])
])

function accentTopClass(accent: 'yachiyo' | 'moonmist' | 'torii') {
  if (accent === 'moonmist') return 'bg-secondary'
  if (accent === 'torii') return 'bg-error'
  return 'bg-primary'
}

function accentIconClass(accent: 'yachiyo' | 'moonmist' | 'torii') {
  if (accent === 'moonmist') return 'text-secondary border-secondary/30 bg-secondary/10'
  if (accent === 'torii') return 'text-error border-error/30 bg-error/10'
  return 'text-primary border-primary/30 bg-primary/10'
}

function accentBadgeColor(accent: 'yachiyo' | 'moonmist' | 'torii') {
  if (accent === 'moonmist') return 'secondary' as const
  if (accent === 'torii') return 'error' as const
  return 'primary' as const
}
</script>

<template>
  <div
    class="relative min-h-[calc(100vh-8rem)] overflow-hidden tsukuyomi-backdrop"
    :class="{ 'motion-paused': motionPaused }"
  >
    <InterestsStarfallBackdrop />

    <UContainer class="relative z-10 py-14 sm:py-20">
      <div class="text-center max-w-2xl mx-auto mb-10">
        <h1 class="font-stage text-3xl sm:text-4xl font-bold tracking-[0.16em] text-highlighted">
          {{ messages.interests.heading }}
        </h1>
        <div class="w-16 h-[2px] tsukuyomi-hairline mx-auto my-4" aria-hidden="true" />
        <p class="text-sm sm:text-base text-muted">
          {{ messages.interests.subtitle }}
        </p>
      </div>

      <div class="flex flex-wrap items-center justify-center gap-2 mb-12">
        <UButton
          v-for="btn in filterButtons"
          :key="btn.key"
          :icon="btn.icon"
          :label="btn.label"
          size="sm"
          :color="activeCategory === btn.key ? 'primary' : 'neutral'"
          :variant="activeCategory === btn.key ? 'solid' : 'outline'"
          class="font-stage tracking-wide"
          @click="activeCategory = btn.key"
        />

        <span class="hidden sm:inline-block w-px h-5 bg-default mx-1" aria-hidden="true" />

        <UButton
          :icon="motionPaused ? 'i-lucide-play' : 'i-lucide-pause'"
          :label="motionPaused ? messages.interests.motionOff : messages.interests.motionOn"
          size="sm"
          color="neutral"
          variant="soft"
          class="font-stage tracking-wide"
          :aria-pressed="motionPaused"
          @click="motionPaused = !motionPaused"
        />
      </div>

      <div class="space-y-14">
        <section v-if="showCute" class="space-y-5">
          <div class="flex items-center gap-3 pb-3 border-b border-default">
            <span
              class="inline-flex items-center justify-center size-9 rounded-md border text-primary border-primary/30 bg-primary/10"
            >
              <UIcon name="i-lucide-heart" class="size-4.5" />
            </span>
            <h2 class="font-stage text-xl sm:text-2xl font-bold tracking-[0.12em] text-highlighted">
              {{ messages.interests.filterCute }}
            </h2>
          </div>

          <div class="grid grid-cols-1 md:grid-cols-2 gap-5">
            <InterestsShiranuiEmberStage />
            <InterestsFlandreCrystalStage />
          </div>

          <div class="grid grid-cols-1 md:grid-cols-3 gap-5">
            <InterestsUsagiBuddyStage />
            <InterestsRagdollCatStage />
            <InterestsFluffyCloudBuddy />
          </div>
        </section>

        <section
          v-for="category in topCategories"
          :key="category.key"
          class="space-y-5"
        >
          <div class="flex items-center gap-3 pb-3 border-b border-default">
            <span
              class="inline-flex items-center justify-center size-9 rounded-md border"
              :class="accentIconClass(category.accent)"
            >
              <UIcon :name="category.icon" class="size-4.5" />
            </span>
            <h2 class="font-stage text-xl sm:text-2xl font-bold tracking-[0.12em] text-highlighted">
              {{ category.title }}
            </h2>
          </div>

          <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            <article
              v-for="item in category.items"
              :key="item.id"
              class="group relative flex flex-col justify-between overflow-hidden bg-elevated/80 border border-default p-6 transition-colors duration-200 hover:border-accented"
            >
              <div
                class="absolute top-0 inset-x-0 h-[2px] transition-opacity duration-300"
                :class="[
                  accentTopClass(category.accent),
                  item.special === 'flandre' || item.special === 'shiranui' || item.special === 'kaguya' ? 'group-hover:opacity-0' : ''
                ]"
                aria-hidden="true"
              />
              <div
                v-if="item.special === 'flandre'"
                class="absolute top-0 inset-x-0 h-[3px] flandre-prism-bar opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                aria-hidden="true"
              />
              <div
                v-if="item.special === 'kaguya'"
                class="absolute top-0 inset-x-0 h-[3px] yachiyo-moon-bar opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                aria-hidden="true"
              />
              <div
                v-if="item.special === 'shiranui'"
                class="absolute top-0 inset-x-0 h-[3px] shiranui-ember-bar opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                aria-hidden="true"
              />

              <div>
                <div class="flex flex-wrap items-center justify-between gap-2">
                  <h3 class="font-stage text-lg font-bold tracking-wide text-highlighted">
                    {{ item.name }}
                  </h3>
                  <UBadge
                    v-if="item.badge"
                    :label="item.badge"
                    :color="accentBadgeColor(category.accent)"
                    variant="subtle"
                    size="sm"
                    class="rounded-full font-stage"
                  />
                </div>

                <p class="mt-3 text-sm text-toned leading-relaxed">
                  {{ item.detail }}
                </p>
              </div>

              <div v-if="item.tags?.length" class="flex flex-wrap gap-1.5 mt-5 pt-3.5 border-t border-muted">
                <UBadge
                  v-for="tag in item.tags"
                  :key="tag"
                  :label="tag"
                  color="neutral"
                  variant="subtle"
                  size="sm"
                  class="text-[11px]"
                />
              </div>
            </article>
          </div>
        </section>

        <InterestsMusicShowcase v-if="showMusic" />

        <section v-if="showArt && artCategory" class="space-y-5">
          <div class="flex items-center gap-3 pb-3 border-b border-default">
            <span
              class="inline-flex items-center justify-center size-9 rounded-md border"
              :class="accentIconClass(artCategory.accent)"
            >
              <UIcon :name="artCategory.icon" class="size-4.5" />
            </span>
            <h2 class="font-stage text-xl sm:text-2xl font-bold tracking-[0.12em] text-highlighted">
              {{ artCategory.title }}
            </h2>
          </div>

          <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            <article
              v-for="item in artCategory.items"
              :key="item.id"
              class="group relative flex flex-col justify-between overflow-hidden bg-elevated/80 border border-default p-6 transition-colors duration-200 hover:border-accented"
            >
              <div
                class="absolute top-0 inset-x-0 h-[2px]"
                :class="accentTopClass(artCategory.accent)"
                aria-hidden="true"
              />

              <div>
                <div class="flex flex-wrap items-center justify-between gap-2">
                  <h3 class="font-stage text-lg font-bold tracking-wide text-highlighted">
                    {{ item.name }}
                  </h3>
                  <UBadge
                    v-if="item.badge"
                    :label="item.badge"
                    :color="accentBadgeColor(artCategory.accent)"
                    variant="subtle"
                    size="sm"
                    class="rounded-full font-stage"
                  />
                </div>

                <p class="mt-3 text-sm text-toned leading-relaxed">
                  {{ item.detail }}
                </p>

                <div
                  v-if="item.special === 'csp'"
                  class="mt-4 flex items-center justify-end"
                  aria-hidden="true"
                >
                  <svg viewBox="0 0 180 42" class="w-40 h-10 overflow-visible">
                    <path
                      class="animate-brush-draw"
                      d="M8 30 C32 8 62 34 94 18 C118 6 144 26 170 12"
                      fill="none"
                      stroke="#7da5f8"
                      stroke-width="2"
                      stroke-linecap="round"
                    />
                    <path
                      class="animate-brush-draw"
                      style="animation-delay: 0.45s"
                      d="M148 8 A10 10 0 1 0 148 28 A7.5 7.5 0 1 1 148 8 Z"
                      fill="none"
                      stroke="#be8af1"
                      stroke-width="1.6"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                    />
                    <path
                      d="M167 6 L168.5 9.5 L172 11 L168.5 12.5 L167 16 L165.5 12.5 L162 11 L165.5 9.5 Z"
                      fill="#dfb96e"
                      fill-opacity="0.85"
                    />
                  </svg>
                </div>
              </div>

              <div v-if="item.tags?.length" class="flex flex-wrap gap-1.5 mt-5 pt-3.5 border-t border-muted">
                <UBadge
                  v-for="tag in item.tags"
                  :key="tag"
                  :label="tag"
                  color="neutral"
                  variant="subtle"
                  size="sm"
                  class="text-[11px]"
                />
              </div>
            </article>
          </div>
        </section>
      </div>
    </UContainer>
  </div>
</template>
