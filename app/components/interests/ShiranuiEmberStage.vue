<script setup lang="ts">
const { messages } = useSiteLocale()

const emberCount = ref(0)
const isDancing = ref(false)
let danceTimer: ReturnType<typeof setTimeout> | null = null

function handleIgnite() {
  emberCount.value += 1
  isDancing.value = true
  if (danceTimer) {
    clearTimeout(danceTimer)
  }
  danceTimer = setTimeout(() => {
    isDancing.value = false
    danceTimer = null
  }, 1350)
}

onBeforeUnmount(() => {
  if (danceTimer) {
    clearTimeout(danceTimer)
  }
})
</script>

<template>
  <article
    class="relative flex flex-col justify-between overflow-hidden bg-elevated/85 border border-default p-6 transition-colors duration-200 hover:border-accented"
  >
    <div class="absolute top-0 inset-x-0 h-[2px] shiranui-ember-bar" aria-hidden="true" />

    <div class="flex flex-wrap items-center justify-between gap-2 mb-3">
      <div class="flex items-center gap-2">
        <UIcon name="i-lucide-flame" class="size-4.5 text-error" />
        <h3 class="font-stage text-lg font-bold tracking-wide text-highlighted">
          {{ messages.interests.shiranui.title }}
        </h3>
      </div>
      <UBadge
        :label="messages.interests.shiranui.sub"
        color="error"
        variant="subtle"
        size="sm"
        class="rounded-full font-stage"
      />
    </div>

    <div class="relative my-2 flex flex-col items-center">
      <button
        type="button"
        class="group relative w-full max-w-[270px] rounded-xl border border-muted bg-muted/45 px-4 pt-5 pb-3 transition-all duration-200 hover:border-error/45 focus:outline-none focus-visible:ring-2 focus-visible:ring-error cursor-pointer"
        :aria-label="`${messages.interests.shiranui.title} - ${messages.interests.shiranui.hint}`"
        @click="handleIgnite"
      >
        <div
          class="pointer-events-none absolute top-2.5 right-3 z-10 transition-opacity duration-200"
          :class="isDancing ? 'opacity-100' : 'opacity-0'"
          aria-live="polite"
        >
          <span
            class="inline-block rounded-full border border-error/40 bg-elevated/95 px-2.5 py-0.5 text-xs font-stage text-error shadow-sm"
          >
            {{ messages.interests.shiranui.dance }}
          </span>
        </div>

        <svg
          viewBox="0 0 220 185"
          class="mx-auto w-full max-w-[220px] h-auto overflow-visible select-none"
          role="img"
          :aria-label="messages.interests.shiranui.title"
        >
          <defs>
            <radialGradient id="shiranui-moon" cx="50%" cy="46%" r="52%">
              <stop offset="0%" stop-color="#fde68a" stop-opacity="0.32" />
              <stop offset="50%" stop-color="#d94c63" stop-opacity="0.2" />
              <stop offset="100%" stop-color="#0b1022" stop-opacity="0" />
            </radialGradient>
            <linearGradient id="shiranui-fan" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stop-color="#f76d85" />
              <stop offset="48%" stop-color="#c1354f" />
              <stop offset="100%" stop-color="#732133" />
            </linearGradient>
            <linearGradient id="butterfly-wing-main" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stop-color="#fef08a" />
              <stop offset="45%" stop-color="#f76d85" />
              <stop offset="100%" stop-color="#c1354f" />
            </linearGradient>
            <linearGradient id="butterfly-wing-sub" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stop-color="#fde68a" />
              <stop offset="55%" stop-color="#fb7185" />
              <stop offset="100%" stop-color="#a2273f" />
            </linearGradient>
          </defs>

          <circle cx="110" cy="86" r="68" fill="url(#shiranui-moon)" />
          <circle
            cx="110"
            cy="78"
            r="34"
            fill="#fff7e2"
            :fill-opacity="isDancing ? 0.24 : 0.14"
            stroke="#dfb96e"
            stroke-opacity="0.45"
            stroke-width="1"
            class="transition-opacity duration-300"
          />

          <g stroke="#9dc2fc" stroke-opacity="0.28" fill="none" stroke-linecap="round">
            <path d="M40 160 Q75 154 110 160 T180 160" stroke-width="1.2" />
            <path d="M60 168 Q110 163 160 168" stroke-width="1" stroke-opacity="0.2" />
          </g>

          <g class="animate-fan-sway">
            <path
              d="M110 150 L56 108 A68 68 0 0 1 164 108 Z"
              fill="url(#shiranui-fan)"
              stroke="#dfb96e"
              stroke-width="1.5"
              stroke-linejoin="round"
            />
            <path
              d="M72 120 A48 48 0 0 1 148 120"
              fill="none"
              stroke="#fde68a"
              stroke-opacity="0.55"
              stroke-width="1.1"
              stroke-dasharray="3 4"
            />
            <g stroke="#dfb96e" stroke-opacity="0.52" stroke-width="1">
              <line x1="110" y1="150" x2="74" y2="100" />
              <line x1="110" y1="150" x2="92" y2="93" />
              <line x1="110" y1="150" x2="110" y2="90" />
              <line x1="110" y1="150" x2="128" y2="93" />
              <line x1="110" y1="150" x2="146" y2="100" />
            </g>
            <circle cx="110" cy="150" r="3.5" fill="#fde68a" stroke="#732133" stroke-width="1.2" />
          </g>

          <g
            class="animate-butterfly-float"
            style="--bf-dur: 3.8s"
          >
            <g transform="translate(110 62)">
              <g
                class="animate-wing-flutter transition-transform duration-200"
                style="--wing-dur: 0.68s"
              >
                <path
                  d="M0 0 C-10 -18 -30 -18 -27 -2 C-25 8 -10 10 0 4 Z"
                  fill="url(#butterfly-wing-main)"
                  stroke="#fde68a"
                  stroke-opacity="0.7"
                  stroke-width="0.9"
                />
                <path
                  d="M0 4 C-12 7 -22 18 -13 22 C-5 24 -1 14 0 8 Z"
                  fill="url(#butterfly-wing-sub)"
                />
                <path
                  d="M0 0 C10 -18 30 -18 27 -2 C25 8 10 10 0 4 Z"
                  fill="url(#butterfly-wing-main)"
                  stroke="#fde68a"
                  stroke-opacity="0.7"
                  stroke-width="0.9"
                />
                <path
                  d="M0 4 C12 7 22 18 13 22 C5 24 1 14 0 8 Z"
                  fill="url(#butterfly-wing-sub)"
                />
                <ellipse cx="0" cy="4" rx="1.8" ry="8" fill="#fef08a" />
              </g>
            </g>
          </g>

          <g class="animate-butterfly-float" style="--bf-dur: 4.8s; animation-delay: -1.4s">
            <g transform="translate(56 76) scale(0.62) rotate(-14)">
              <g class="animate-wing-flutter" style="--wing-dur: 0.82s">
                <path
                  d="M0 0 C-10 -18 -30 -18 -27 -2 C-25 8 -10 10 0 4 Z"
                  fill="url(#butterfly-wing-sub)"
                />
                <path
                  d="M0 4 C-12 7 -22 18 -13 22 C-5 24 -1 14 0 8 Z"
                  fill="#d94c63"
                />
                <path
                  d="M0 0 C10 -18 30 -18 27 -2 C25 8 10 10 0 4 Z"
                  fill="url(#butterfly-wing-sub)"
                />
                <path
                  d="M0 4 C12 7 22 18 13 22 C5 24 1 14 0 8 Z"
                  fill="#d94c63"
                />
                <ellipse cx="0" cy="4" rx="1.8" ry="8" fill="#fde68a" />
              </g>
            </g>
          </g>

          <g class="animate-butterfly-float" style="--bf-dur: 4.4s; animation-delay: -2.6s">
            <g transform="translate(164 72) scale(0.56) rotate(16)">
              <g class="animate-wing-flutter" style="--wing-dur: 0.76s">
                <path
                  d="M0 0 C-10 -18 -30 -18 -27 -2 C-25 8 -10 10 0 4 Z"
                  fill="url(#butterfly-wing-sub)"
                />
                <path
                  d="M0 4 C-12 7 -22 18 -13 22 C-5 24 -1 14 0 8 Z"
                  fill="#d94c63"
                />
                <path
                  d="M0 0 C10 -18 30 -18 27 -2 C25 8 10 10 0 4 Z"
                  fill="url(#butterfly-wing-sub)"
                />
                <path
                  d="M0 4 C12 7 22 18 13 22 C5 24 1 14 0 8 Z"
                  fill="#d94c63"
                />
                <ellipse cx="0" cy="4" rx="1.8" ry="8" fill="#fde68a" />
              </g>
            </g>
          </g>

          <g aria-hidden="true">
            <circle class="animate-ember-rise" style="--ember-dur: 3.1s" cx="76" cy="126" r="2.2" fill="#fde68a" />
            <circle class="animate-ember-rise" style="--ember-dur: 3.7s; animation-delay: -1.1s" cx="144" cy="120" r="2.4" fill="#f76d85" />
            <circle class="animate-ember-rise" style="--ember-dur: 2.9s; animation-delay: -2.0s" cx="112" cy="112" r="2" fill="#fb923c" />
          </g>

          <g v-if="isDancing" :key="emberCount" aria-hidden="true">
            <path
              class="animate-cat-heart"
              d="M84 36 L86.5 41.5 L92 44 L86.5 46.5 L84 52 L81.5 46.5 L76 44 L81.5 41.5 Z"
              fill="#fde68a"
            />
            <path
              class="animate-cat-heart"
              style="animation-delay: 140ms"
              d="M138 34 L140.5 39.5 L146 42 L140.5 44.5 L138 50 L135.5 44.5 L130 42 L135.5 39.5 Z"
              fill="#f76d85"
            />
            <path
              class="animate-cat-heart"
              style="animation-delay: 240ms"
              d="M110 20 L112 24.5 L116.5 26.5 L112 28.5 L110 33 L108 28.5 L103.5 26.5 L108 24.5 Z"
              fill="#fb923c"
            />
          </g>
        </svg>

        <div class="mt-2 flex items-center justify-center gap-2 text-xs text-muted">
          <UIcon name="i-lucide-flame" class="size-3.5 text-error" />
          <span v-if="emberCount === 0">{{ messages.interests.shiranui.hint }}</span>
          <span v-else class="font-medium text-toned">
            {{ messages.interests.shiranui.count }} {{ emberCount }}
          </span>
        </div>
      </button>
    </div>

    <p class="mt-3 text-sm text-toned leading-relaxed">
      {{ messages.interests.shiranui.desc }}
    </p>
  </article>
</template>
