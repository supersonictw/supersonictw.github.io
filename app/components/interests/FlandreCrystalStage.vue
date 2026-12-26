<script setup lang="ts">
const { messages } = useSiteLocale()

const glowCount = ref(0)
const isGlowing = ref(false)
let glowTimer: ReturnType<typeof setTimeout> | null = null

const crystals = [
  { id: 1, x: 22.5, stemY1: 53, stemY2: 61, topY: 60, midY: 76, botY: 92, base: '#5CE1E6', hi: '#95EBEF', delay: '0s' },
  { id: 2, x: 38.5, stemY1: 39, stemY2: 47, topY: 46, midY: 62, botY: 78, base: '#3876F2', hi: '#7EA6F7', delay: '0.28s' },
  { id: 3, x: 54.5, stemY1: 26, stemY2: 35, topY: 34, midY: 50, botY: 66, base: '#8C52FF', hi: '#B58CFF', delay: '0.56s' },
  { id: 4, x: 71.5, stemY1: 26, stemY2: 36, topY: 35, midY: 50.5, botY: 66, base: '#FF66C4', hi: '#FF9CD9', delay: '0.84s' },
  { id: 5, x: 87.5, stemY1: 41, stemY2: 52, topY: 51, midY: 66.5, botY: 82, base: '#FF914D', hi: '#FFB78B', delay: '1.12s' },
  { id: 6, x: 103.5, stemY1: 57, stemY2: 68, topY: 67, midY: 82.5, botY: 98, base: '#FFDE59', hi: '#FFEA93', delay: '1.4s' },
  { id: 7, x: 119.5, stemY1: 74, stemY2: 84, topY: 83, midY: 98.5, botY: 114, base: '#7ED957', hi: '#ABE692', delay: '1.68s' },
  { id: 8, x: 135.5, stemY1: 90, stemY2: 100, topY: 99, midY: 114.5, botY: 130, base: '#5CE1E6', hi: '#95EBEF', delay: '1.96s' }
]

function handleRefract() {
  glowCount.value += 1
  isGlowing.value = true
  if (glowTimer) {
    clearTimeout(glowTimer)
  }
  glowTimer = setTimeout(() => {
    isGlowing.value = false
    glowTimer = null
  }, 1300)
}

onBeforeUnmount(() => {
  if (glowTimer) {
    clearTimeout(glowTimer)
  }
})
</script>

<template>
  <article
    class="relative flex flex-col justify-between overflow-hidden bg-elevated/85 border border-default p-6 transition-colors duration-200 hover:border-accented"
  >
    <div class="absolute top-0 inset-x-0 h-[2px] flandre-prism-bar" aria-hidden="true" />

    <div class="flex flex-wrap items-center justify-between gap-2 mb-3">
      <div class="flex items-center gap-2">
        <UIcon name="i-lucide-gem" class="size-4.5 text-secondary" />
        <h3 class="font-stage text-lg font-bold tracking-wide text-highlighted">
          {{ messages.interests.flandre.title }}
        </h3>
      </div>
      <UBadge
        :label="messages.interests.flandre.sub"
        color="secondary"
        variant="subtle"
        size="sm"
        class="rounded-full font-stage"
      />
    </div>

    <div class="relative my-2 flex flex-col items-center">
      <button
        type="button"
        class="group relative w-full max-w-[270px] rounded-xl border border-muted bg-muted/45 px-4 pt-5 pb-3 transition-all duration-200 hover:border-secondary/45 focus:outline-none focus-visible:ring-2 focus-visible:ring-secondary cursor-pointer"
        :aria-label="`${messages.interests.flandre.title} - ${messages.interests.flandre.hint}`"
        @click="handleRefract"
      >
        <div
          class="pointer-events-none absolute top-2.5 right-3 z-10 transition-opacity duration-200"
          :class="isGlowing ? 'opacity-100' : 'opacity-0'"
          aria-live="polite"
        >
          <span
            class="inline-block rounded-full border border-secondary/40 bg-elevated/95 px-2.5 py-0.5 text-xs font-stage text-secondary shadow-sm"
          >
            {{ messages.interests.flandre.glow }}
          </span>
        </div>

        <svg
          viewBox="0 0 220 185"
          class="mx-auto w-full max-w-[220px] h-auto overflow-visible select-none"
          role="img"
          :aria-label="messages.interests.flandre.title"
        >
          <defs>
            <radialGradient id="flandre-halo" cx="50%" cy="46%" r="54%">
              <stop offset="0%" stop-color="#ff66c4" stop-opacity="0.24" />
              <stop offset="48%" stop-color="#8c52ff" stop-opacity="0.14" />
              <stop offset="100%" stop-color="#0b1022" stop-opacity="0" />
            </radialGradient>
            <filter id="flandre-prism-glow" x="-25%" y="-25%" width="150%" height="150%">
              <feGaussianBlur stdDeviation="2.6" result="blur" />
              <feComposite in="SourceGraphic" in2="blur" operator="over" />
            </filter>
          </defs>

          <circle
            cx="110"
            cy="92"
            r="68"
            fill="url(#flandre-halo)"
            :fill-opacity="isGlowing ? 1 : 0.72"
            class="transition-opacity duration-300"
          />

          <circle
            cx="110"
            cy="92"
            r="52"
            fill="none"
            stroke="#dfb96e"
            stroke-opacity="0.26"
            stroke-width="0.9"
            stroke-dasharray="2 5"
          />

          <g class="animate-flandre-wing">
            <g transform="translate(24 20)">
              <g
                class="transition-transform duration-200"
                :class="isGlowing ? 'scale-[1.04]' : ''"
                style="transform-origin: 84px 72px"
              >
                <g stroke="#3d3548" stroke-width="2.2" stroke-linecap="butt">
                  <line
                    v-for="c in crystals"
                    :key="`stem-${c.id}`"
                    :x1="c.x"
                    :y1="c.stemY1"
                    :x2="c.x"
                    :y2="c.stemY2"
                  />
                </g>

                <polygon
                  points="8,61 64,14 164,114 103,57 64,21 12,66"
                  fill="#2c2638"
                  stroke="#9dc2fc"
                  stroke-opacity="0.32"
                  stroke-width="0.8"
                />

                <g filter="url(#flandre-prism-glow)">
                  <g
                    v-for="c in crystals"
                    :key="`gem-${c.id}`"
                    class="animate-prism-pulse"
                    :style="{ animationDelay: c.delay }"
                  >
                    <polygon
                      :points="`${c.x},${c.topY} ${c.x + 6.5},${c.midY} ${c.x},${c.botY} ${c.x - 6.5},${c.midY}`"
                      :fill="c.base"
                    />
                    <polygon
                      :points="`${c.x},${c.topY} ${c.x + 6.5},${c.midY} ${c.x},${c.midY}`"
                      :fill="c.hi"
                    />
                  </g>
                </g>
              </g>
            </g>
          </g>

          <g v-if="isGlowing" :key="glowCount" aria-hidden="true">
            <polygon
              class="animate-cat-heart"
              points="64,34 68,42 64,50 60,42"
              fill="#5ce1e6"
            />
            <polygon
              class="animate-cat-heart"
              style="animation-delay: 110ms"
              points="108,20 112,28 108,36 104,28"
              fill="#ff66c4"
            />
            <polygon
              class="animate-cat-heart"
              style="animation-delay: 200ms"
              points="152,38 156,46 152,54 148,46"
              fill="#ffde59"
            />
            <polygon
              class="animate-cat-heart"
              style="animation-delay: 280ms"
              points="130,26 133.5,33 130,40 126.5,33"
              fill="#8c52ff"
            />
          </g>
        </svg>

        <div class="mt-2 flex items-center justify-center gap-2 text-xs text-muted">
          <UIcon name="i-lucide-sparkles" class="size-3.5 text-secondary" />
          <span v-if="glowCount === 0">{{ messages.interests.flandre.hint }}</span>
          <span v-else class="font-medium text-toned">
            {{ messages.interests.flandre.count }} {{ glowCount }}
          </span>
        </div>
      </button>
    </div>

    <p class="mt-3 text-sm text-toned leading-relaxed">
      {{ messages.interests.flandre.desc }}
    </p>
  </article>
</template>
