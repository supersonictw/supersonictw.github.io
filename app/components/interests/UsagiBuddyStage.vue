<script setup lang="ts">
const { messages } = useSiteLocale()

const cheerCount = ref(0)
const isExcited = ref(false)
let cheerTimer: ReturnType<typeof setTimeout> | null = null

function handleCheer() {
  cheerCount.value += 1
  isExcited.value = true
  if (cheerTimer) {
    clearTimeout(cheerTimer)
  }
  cheerTimer = setTimeout(() => {
    isExcited.value = false
    cheerTimer = null
  }, 1150)
}

onBeforeUnmount(() => {
  if (cheerTimer) {
    clearTimeout(cheerTimer)
  }
})
</script>

<template>
  <article
    class="relative flex flex-col justify-between overflow-hidden bg-elevated/85 border border-default p-6 transition-colors duration-200 hover:border-accented"
  >
    <div class="absolute top-0 inset-x-0 h-[2px] bg-warning" aria-hidden="true" />

    <div class="flex flex-wrap items-center justify-between gap-2 mb-3">
      <div class="flex items-center gap-2">
        <UIcon name="i-lucide-rabbit" class="size-4.5 text-warning" />
        <h3 class="font-stage text-lg font-bold tracking-wide text-highlighted">
          {{ messages.interests.usagi.title }}
        </h3>
      </div>
      <UBadge
        :label="messages.interests.usagi.sub"
        color="warning"
        variant="subtle"
        size="sm"
        class="rounded-full font-stage"
      />
    </div>

    <div class="relative my-2 flex flex-col items-center">
      <button
        type="button"
        class="group relative w-full max-w-[280px] rounded-xl border border-muted bg-muted/45 px-3 pt-4 pb-3 transition-all duration-200 hover:border-warning/50 focus:outline-none focus-visible:ring-2 focus-visible:ring-warning cursor-pointer"
        :aria-label="`${messages.interests.usagi.title} - ${messages.interests.usagi.hint}`"
        @click="handleCheer"
      >
        <div
          class="pointer-events-none absolute top-2.5 right-3 z-10 transition-opacity duration-200"
          :class="isExcited ? 'opacity-100' : 'opacity-0'"
          aria-live="polite"
        >
          <span
            class="inline-block rounded-full border border-warning/45 bg-elevated/95 px-2.5 py-0.5 text-xs font-stage font-bold text-warning shadow-sm"
          >
            {{ messages.interests.usagi.cheer }}
          </span>
        </div>

        <svg
          viewBox="0 0 240 200"
          class="mx-auto w-full max-w-[240px] h-auto overflow-visible select-none"
          role="img"
          :aria-label="messages.interests.usagi.title"
        >
          <defs>
            <radialGradient id="us-aura" cx="50%" cy="48%" r="54%">
              <stop offset="0%" stop-color="#ffe78c" stop-opacity="0.38" />
              <stop offset="56%" stop-color="#f79bb0" stop-opacity="0.14" />
              <stop offset="100%" stop-color="#f59e0b" stop-opacity="0" />
            </radialGradient>
            <radialGradient id="us-fur" cx="46%" cy="32%" r="66%">
              <stop offset="0%" stop-color="#fffbe0" />
              <stop offset="68%" stop-color="#fce89c" />
              <stop offset="100%" stop-color="#f0cd6e" />
            </radialGradient>
            <linearGradient id="us-ear-inner" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stop-color="#fac4ce" />
              <stop offset="100%" stop-color="#f295a9" />
            </linearGradient>
            <radialGradient id="us-shadow" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stop-color="#d49f3e" stop-opacity="0.34" />
              <stop offset="100%" stop-color="#d49f3e" stop-opacity="0" />
            </radialGradient>
          </defs>

          <!-- Sunny energetic backdrop aura -->
          <circle
            cx="120"
            cy="100"
            r="82"
            fill="url(#us-aura)"
            :fill-opacity="isExcited ? 1 : 0.78"
            class="transition-opacity duration-200"
          />

          <!-- Whimsical ambient motion arcs & sparkle ticks -->
          <g aria-hidden="true" stroke-linecap="round">
            <path
              d="M42 94 C34 86 35 72 44 64"
              fill="none"
              stroke="#f5b342"
              stroke-opacity="0.5"
              stroke-width="1.6"
              stroke-dasharray="4 4"
            />
            <path
              d="M198 94 C206 86 205 72 196 64"
              fill="none"
              stroke="#f5b342"
              stroke-opacity="0.5"
              stroke-width="1.6"
              stroke-dasharray="4 4"
            />
            <path
              class="animate-twinkle-soft"
              style="--tw-dur: 2.2s"
              d="M52 46 L54 51 L59 53 L54 55 L52 60 L50 55 L45 53 L50 51 Z"
              fill="#f59e0b"
            />
            <path
              class="animate-twinkle-soft"
              style="--tw-dur: 2.6s; animation-delay: -0.9s"
              d="M190 48 L192 52.5 L196.5 54.5 L192 56.5 L190 61 L188 56.5 L183.5 54.5 L188 52.5 Z"
              fill="#f77ca0"
            />
            <circle class="animate-twinkle-soft" style="--tw-dur: 1.9s; animation-delay: -0.4s" cx="46" cy="136" r="2.6" fill="#7da5f8" fill-opacity="0.7" />
            <circle class="animate-twinkle-soft" style="--tw-dur: 2.3s; animation-delay: -1.3s" cx="196" cy="134" r="2.4" fill="#f59e0b" fill-opacity="0.75" />
            <!-- Energetic little dust puffs beside feet -->
            <path d="M56 168 C52 166 53 160 58 161 C61 157 67 159 67 164" fill="#fff8df" fill-opacity="0.65" stroke="#d8a84a" stroke-opacity="0.4" stroke-width="1.1" />
            <path d="M184 168 C188 166 187 160 182 161 C179 157 173 159 173 164" fill="#fff8df" fill-opacity="0.65" stroke="#d8a84a" stroke-opacity="0.4" stroke-width="1.1" />
          </g>

          <!-- Warm bouncy ground shadow -->
          <ellipse cx="120" cy="175" rx="54" ry="9.5" fill="url(#us-shadow)" class="animate-cloud-shadow" />

          <!-- Energetic bouncing Usagi bunny -->
          <g class="animate-usagi-bounce" style="transform-origin: 120px 160px; transform-box: view-box;">
            <g
              class="transition-transform duration-200 ease-out"
              :class="isExcited ? '-translate-y-4 scale-[1.05]' : ''"
              style="transform-origin: 120px 104px; transform-box: view-box;"
            >
              <!-- Tiny fluffy white tail puff -->
              <path
                d="M150 144 C157 139 164 143 163 150 C166 154 161 160 155 159 C151 162 145 157 146 152 Z"
                fill="#fffef7"
                stroke="#624a3c"
                stroke-width="1.8"
                stroke-linejoin="round"
              />

              <!-- Tall expressive left ear -->
              <g class="animate-usagi-ear-l" style="transform-origin: 102px 62px; transform-box: view-box;">
                <path
                  d="M95 66 C87 40 85 18 94 14 C104 11 111 35 111 63 Z"
                  fill="url(#us-fur)"
                  stroke="#624a3c"
                  stroke-width="2.1"
                  stroke-linejoin="round"
                />
                <path
                  d="M98 56 C93 38 92 23 96 21 C101 19 105 35 106 55 Z"
                  fill="url(#us-ear-inner)"
                />
                <path d="M97 26 C95 34 96 42 97 48" stroke="#ffe1e7" stroke-width="1.4" stroke-linecap="round" fill="none" />
              </g>

              <!-- Tall expressive right ear -->
              <g class="animate-usagi-ear-r" style="transform-origin: 138px 62px; transform-box: view-box;">
                <path
                  d="M129 63 C129 35 136 11 146 14 C155 18 153 40 145 66 Z"
                  fill="url(#us-fur)"
                  stroke="#624a3c"
                  stroke-width="2.1"
                  stroke-linejoin="round"
                />
                <path
                  d="M134 55 C135 35 139 19 144 21 C148 23 147 38 142 56 Z"
                  fill="url(#us-ear-inner)"
                />
                <path d="M143 26 C145 34 144 42 143 48" stroke="#ffe1e7" stroke-width="1.4" stroke-linecap="round" fill="none" />
              </g>

              <!-- Bouncy rounded feet -->
              <ellipse
                cx="102"
                cy="164"
                rx="11"
                ry="6.8"
                transform="rotate(-8 102 164)"
                fill="url(#us-fur)"
                stroke="#624a3c"
                stroke-width="2"
              />
              <ellipse
                cx="138"
                cy="164"
                rx="11"
                ry="6.8"
                transform="rotate(8 138 164)"
                fill="url(#us-fur)"
                stroke="#624a3c"
                stroke-width="2"
              />

              <!-- Plump pear-shaped body with raised joyful arms -->
              <path
                d="M88 121 C76 114 66 106 67 100 C69 94 79 98 89 109 C92 104 148 104 151 109 C161 98 171 94 173 100 C174 106 164 114 152 121 C157 137 154 162 120 163 C86 162 83 137 88 121 Z"
                fill="url(#us-fur)"
                stroke="#624a3c"
                stroke-width="2.1"
                stroke-linejoin="round"
              />
              <!-- Soft creamy belly patch & lower cel shade -->
              <ellipse cx="120" cy="142" rx="19" ry="15" fill="#fffbe3" fill-opacity="0.58" />
              <path
                d="M90 151 C100 162 140 162 150 151 C138 158 102 158 90 151 Z"
                fill="#e2b44e"
                fill-opacity="0.45"
              />

              <!-- Little motion marks beside raised waving arms -->
              <g stroke="#e09c2b" stroke-width="1.6" stroke-linecap="round" fill="none" stroke-opacity="0.65">
                <path d="M58 97 L62 101" />
                <path d="M62 89 L66 94" />
                <path d="M182 97 L178 101" />
                <path d="M178 89 L174 94" />
              </g>

              <!-- Plump rounded mochi head -->
              <ellipse
                cx="120"
                cy="88"
                rx="39"
                ry="32"
                fill="url(#us-fur)"
                stroke="#624a3c"
                stroke-width="2.1"
              />
              <!-- Crown highlight & soft jaw cel-shade -->
              <ellipse cx="107" cy="67" rx="14" ry="5" fill="#fffef4" fill-opacity="0.88" transform="rotate(-14 107 67)" />
              <path
                d="M89 108 C100 118 140 118 151 108 C139 114 101 114 89 108 Z"
                fill="#e2b44e"
                fill-opacity="0.34"
              />

              <!-- Expressive mischievous brows -->
              <path
                d="M95 75 Q102 68 109 73.5"
                fill="none"
                stroke="#624a3c"
                stroke-width="2"
                stroke-linecap="round"
              />
              <path
                d="M145 75 Q138 68 131 73.5"
                fill="none"
                stroke="#624a3c"
                stroke-width="2"
                stroke-linecap="round"
              />

              <!-- Idle playful face -->
              <g v-if="!isExcited">
                <g transform="translate(103 86)">
                  <ellipse cx="0" cy="0" rx="5.2" ry="5.6" fill="#3a2c25" />
                  <ellipse cx="-1.5" cy="-1.9" rx="2" ry="2.2" fill="#ffffff" />
                  <circle cx="1.6" cy="2.3" r="0.9" fill="#ffe6bf" fill-opacity="0.85" />
                </g>
                <g transform="translate(137 86)">
                  <ellipse cx="0" cy="0" rx="5.2" ry="5.6" fill="#3a2c25" />
                  <ellipse cx="-1.5" cy="-1.9" rx="2" ry="2.2" fill="#ffffff" />
                  <circle cx="1.6" cy="2.3" r="0.9" fill="#ffe6bf" fill-opacity="0.85" />
                </g>
                <!-- Tiny joyful cheeky grin -->
                <path
                  d="M113 96.5 Q116.5 101.5 120 97.5 Q123.5 101.5 127 96.5"
                  fill="none"
                  stroke="#5b4336"
                  stroke-width="2"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                />
              </g>

              <!-- Excited YAHA! > < face -->
              <g v-else>
                <path
                  d="M95 82 L106 86.5 L95 91"
                  fill="none"
                  stroke="#3a2c25"
                  stroke-width="2.5"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                />
                <path
                  d="M145 82 L134 86.5 L145 91"
                  fill="none"
                  stroke="#3a2c25"
                  stroke-width="2.5"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                />
                <path
                  d="M110 94 C112 109 128 109 130 94 Q120 96 110 94 Z"
                  fill="#ef7389"
                  stroke="#5b4336"
                  stroke-width="1.8"
                  stroke-linejoin="round"
                />
                <path
                  d="M114.5 101.5 Q120 97.5 125.5 101.5 C124 106 116 106 114.5 101.5 Z"
                  fill="#ffabb9"
                />
              </g>

              <!-- Rosy blush cheeks with cute manga hash strokes -->
              <g>
                <ellipse
                  cx="90"
                  cy="96"
                  rx="7.5"
                  ry="4"
                  fill="#f78fa7"
                  :fill-opacity="isExcited ? 0.82 : 0.5"
                  class="transition-opacity duration-200"
                />
                <ellipse
                  cx="150"
                  cy="96"
                  rx="7.5"
                  ry="4"
                  fill="#f78fa7"
                  :fill-opacity="isExcited ? 0.82 : 0.5"
                  class="transition-opacity duration-200"
                />
                <g stroke="#e05c7d" stroke-opacity="0.55" stroke-width="1" stroke-linecap="round">
                  <line x1="87" y1="97.5" x2="89" y2="94.5" />
                  <line x1="91" y1="97.5" x2="93" y2="94.5" />
                  <line x1="147" y1="97.5" x2="149" y2="94.5" />
                  <line x1="151" y1="97.5" x2="153" y2="94.5" />
                </g>
              </g>
            </g>

            <!-- High-energy YAHA burst on click -->
            <g v-if="isExcited" :key="cheerCount" aria-hidden="true">
              <path
                class="animate-cat-heart"
                d="M54 38 L57 45 L64 48 L57 51 L54 58 L51 51 L44 48 L51 45 Z"
                fill="#f59e0b"
              />
              <path
                class="animate-cat-heart"
                style="animation-delay: 100ms"
                d="M186 36 L189 43 L196 46 L189 49 L186 56 L183 49 L176 46 L183 43 Z"
                fill="#f76d85"
              />
              <path
                class="animate-cat-heart"
                style="animation-delay: 180ms"
                d="M120 8 L122.5 14 L128.5 16.5 L122.5 19 L120 25 L117.5 19 L111.5 16.5 L117.5 14 Z"
                fill="#7da5f8"
              />
              <!-- Radiating comic spark strokes -->
              <g class="animate-ripple-burst" stroke="#f59e0b" stroke-width="2" stroke-linecap="round" fill="none">
                <line x1="66" y1="70" x2="54" y2="62" />
                <line x1="174" y1="70" x2="186" y2="62" />
                <line x1="68" y1="128" x2="56" y2="134" />
                <line x1="172" y1="128" x2="184" y2="134" />
              </g>
            </g>
          </g>
        </svg>

        <div class="mt-2 flex items-center justify-center gap-2 text-xs text-muted">
          <UIcon name="i-lucide-zap" class="size-3.5 text-warning" />
          <span v-if="cheerCount === 0">{{ messages.interests.usagi.hint }}</span>
          <span v-else class="font-medium text-toned">
            {{ messages.interests.usagi.count }} +{{ cheerCount }}
          </span>
        </div>
      </button>
    </div>

    <p class="mt-3 text-sm text-toned leading-relaxed">
      {{ messages.interests.usagi.desc }}
    </p>
  </article>
</template>
