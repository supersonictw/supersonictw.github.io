<script setup lang="ts">
const { messages } = useSiteLocale()

const hopCount = ref(0)
const isHopping = ref(false)
let hopTimer: ReturnType<typeof setTimeout> | null = null

function handleHop() {
  hopCount.value += 1
  isHopping.value = true
  if (hopTimer) {
    clearTimeout(hopTimer)
  }
  hopTimer = setTimeout(() => {
    isHopping.value = false
    hopTimer = null
  }, 1150)
}

onBeforeUnmount(() => {
  if (hopTimer) {
    clearTimeout(hopTimer)
  }
})
</script>

<template>
  <article
    class="relative flex flex-col justify-between overflow-hidden bg-elevated/85 border border-default p-6 transition-colors duration-200 hover:border-accented"
  >
    <div class="absolute top-0 inset-x-0 h-[2px] bg-secondary" aria-hidden="true" />

    <div class="flex flex-wrap items-center justify-between gap-2 mb-3">
      <div class="flex items-center gap-2">
        <UIcon name="i-lucide-cloud" class="size-4.5 text-secondary" />
        <h3 class="font-stage text-lg font-bold tracking-wide text-highlighted">
          {{ messages.interests.cloudBuddy.title }}
        </h3>
      </div>
      <UBadge
        :label="messages.interests.cloudBuddy.sub"
        color="secondary"
        variant="subtle"
        size="sm"
        class="rounded-full font-stage"
      />
    </div>

    <div class="relative my-2 flex flex-col items-center">
      <button
        type="button"
        class="group relative w-full max-w-[280px] rounded-xl border border-muted bg-muted/45 px-3 pt-4 pb-3 transition-all duration-200 hover:border-secondary/45 focus:outline-none focus-visible:ring-2 focus-visible:ring-secondary cursor-pointer"
        :aria-label="`${messages.interests.cloudBuddy.title} - ${messages.interests.cloudBuddy.hint}`"
        @click="handleHop"
      >
        <div
          class="pointer-events-none absolute top-2.5 right-3 z-10 transition-opacity duration-200"
          :class="isHopping ? 'opacity-100' : 'opacity-0'"
          aria-live="polite"
        >
          <span
            class="inline-block rounded-full border border-secondary/40 bg-elevated/95 px-2.5 py-0.5 text-xs font-stage text-secondary shadow-sm"
          >
            {{ messages.interests.cloudBuddy.happy }}
          </span>
        </div>

        <svg
          viewBox="0 0 240 200"
          class="mx-auto w-full max-w-[240px] h-auto overflow-visible select-none"
          role="img"
          :aria-label="messages.interests.cloudBuddy.title"
        >
          <defs>
            <radialGradient id="cb-sky-halo" cx="50%" cy="46%" r="54%">
              <stop offset="0%" stop-color="#c3dcff" stop-opacity="0.46" />
              <stop offset="56%" stop-color="#d8c3fb" stop-opacity="0.2" />
              <stop offset="100%" stop-color="#7da5f8" stop-opacity="0" />
            </radialGradient>
            <radialGradient id="cb-moon-glow" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stop-color="#fff8d6" stop-opacity="0.34" />
              <stop offset="100%" stop-color="#c7dcfe" stop-opacity="0" />
            </radialGradient>
            <linearGradient id="cb-cloud-back" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stop-color="#eef4ff" />
              <stop offset="100%" stop-color="#c4d6fb" />
            </linearGradient>
            <linearGradient id="cb-cloud-front" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stop-color="#ffffff" />
              <stop offset="68%" stop-color="#edf4ff" />
              <stop offset="100%" stop-color="#cadfff" />
            </linearGradient>
            <radialGradient id="cb-fur" cx="50%" cy="32%" r="68%">
              <stop offset="0%" stop-color="#ffffff" />
              <stop offset="76%" stop-color="#f5f9ff" />
              <stop offset="100%" stop-color="#dce8ff" />
            </radialGradient>
            <linearGradient id="cb-ear-grad" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stop-color="#ffffff" />
              <stop offset="65%" stop-color="#f2f7ff" />
              <stop offset="100%" stop-color="#d3e3ff" />
            </linearGradient>
            <radialGradient id="cb-eye" cx="50%" cy="35%" r="62%">
              <stop offset="0%" stop-color="#2c58c9" />
              <stop offset="56%" stop-color="#4e83f2" />
              <stop offset="100%" stop-color="#96c3ff" />
            </radialGradient>
          </defs>

          <!-- Soft sky halo -->
          <circle
            cx="120"
            cy="96"
            r="84"
            fill="url(#cb-sky-halo)"
            :fill-opacity="isHopping ? 1 : 0.85"
            class="transition-opacity duration-300"
          />
          <circle cx="54" cy="40" r="28" fill="url(#cb-moon-glow)" aria-hidden="true" />

          <!-- Floating pastel starlight accents & miniature crescent moon -->
          <g aria-hidden="true">
            <path
              d="M44 34 A10 10 0 1 0 54 50 A7.8 7.8 0 1 1 44 34 Z"
              fill="#fae3a2"
              stroke="#e5bd6c"
              stroke-opacity="0.45"
              stroke-width="0.7"
            />
            <path
              class="animate-twinkle-soft"
              style="--tw-dur: 3.1s"
              d="M196 34 L198 39 L203 41 L198 43 L196 48 L194 43 L189 41 L194 39 Z"
              fill="#d5b2fa"
            />
            <path
              class="animate-twinkle-soft"
              style="--tw-dur: 2.5s; animation-delay: -1.1s"
              d="M72 28 L73.5 31.8 L77.2 33.2 L73.5 34.7 L72 38.5 L70.5 34.7 L66.8 33.2 L70.5 31.8 Z"
              fill="#9dc2fc"
            />
            <circle class="animate-twinkle-soft" style="--tw-dur: 2.8s; animation-delay: -0.7s" cx="182" cy="64" r="2.2" fill="#fae3a2" />
            <circle class="animate-twinkle-soft" style="--tw-dur: 3.5s; animation-delay: -2s" cx="38" cy="76" r="1.9" fill="#9dc2fc" />
            <circle cx="206" cy="146" r="4.5" fill="#ffffff" fill-opacity="0.55" />
            <circle cx="34" cy="142" r="3.4" fill="#d5b2fa" fill-opacity="0.35" />
          </g>

          <!-- Soft cloud drop shadow synced with floating bob -->
          <ellipse
            cx="120"
            cy="176"
            rx="62"
            ry="8.5"
            fill="#5e86db"
            fill-opacity="0.2"
            class="animate-cloud-shadow"
          />

          <!-- Floating cloud pillow + long-eared puppy -->
          <g class="animate-cloud-float">
            <g
              class="transition-transform duration-300 ease-out"
              :class="isHopping ? '-translate-y-3 scale-[1.03]' : ''"
              style="transform-origin: 120px 104px; transform-box: view-box;"
            >
              <!-- Back pastel cloud layer -->
              <path
                d="M44 134 C34 128 36 112 49 109 C55 95 76 92 89 101 C102 90 138 90 151 101 C164 92 185 95 191 109 C204 112 206 128 196 134 Z"
                fill="url(#cb-cloud-back)"
                stroke="#85acec"
                stroke-opacity="0.48"
                stroke-width="1.2"
                stroke-linejoin="round"
              />

              <!-- Curly cinnamon-roll tail peeking out right -->
              <g>
                <circle
                  cx="154"
                  cy="121"
                  r="11.5"
                  fill="url(#cb-fur)"
                  stroke="#6f97de"
                  stroke-width="1.5"
                />
                <path
                  d="M151 121.5 C150 116.8 157.5 116.5 157.5 121.5 C157.5 125 153 126.2 151.6 123.5"
                  fill="none"
                  stroke="#6f97de"
                  stroke-width="1.5"
                  stroke-linecap="round"
                />
                <circle cx="151" cy="116.5" r="2.2" fill="#ffffff" fill-opacity="0.9" />
              </g>

              <!-- Long drooping left ear with soft fluttering -->
              <g class="animate-ear-left" style="transform-origin: 84px 80px; transform-box: view-box;">
                <path
                  d="M87 72 C62 66 31 78 18 100 C11 112 18 128 35 127 C55 126 74 106 86 92 Z"
                  fill="url(#cb-ear-grad)"
                  stroke="#6e96de"
                  stroke-width="1.65"
                  stroke-linejoin="round"
                />
                <!-- Subtle cool underside shadow & soft inner pink tip blush -->
                <path
                  d="M27 121 C44 121 63 108 79 92 C67 110 47 126 33 125 C28 125 25 123 27 121 Z"
                  fill="#b9d1fb"
                  fill-opacity="0.5"
                />
                <ellipse cx="32" cy="114" rx="9" ry="5" fill="#f9b5c8" fill-opacity="0.32" transform="rotate(-18 32 114)" />
                <!-- Delicate inner fold line -->
                <path
                  d="M72 86 C58 88 45 96 36 105"
                  fill="none"
                  stroke="#90b3ee"
                  stroke-opacity="0.55"
                  stroke-width="1.15"
                  stroke-linecap="round"
                />
              </g>

              <!-- Long drooping right ear with opposite fluttering -->
              <g class="animate-ear-right" style="transform-origin: 156px 80px; transform-box: view-box;">
                <path
                  d="M153 72 C178 66 209 78 222 100 C229 112 222 128 205 127 C185 126 166 106 154 92 Z"
                  fill="url(#cb-ear-grad)"
                  stroke="#6e96de"
                  stroke-width="1.65"
                  stroke-linejoin="round"
                />
                <path
                  d="M213 121 C196 121 177 108 161 92 C173 110 193 126 207 125 C212 125 215 123 213 121 Z"
                  fill="#b9d1fb"
                  fill-opacity="0.5"
                />
                <ellipse cx="208" cy="114" rx="9" ry="5" fill="#f9b5c8" fill-opacity="0.32" transform="rotate(18 208 114)" />
                <path
                  d="M168 86 C182 88 195 96 204 105"
                  fill="none"
                  stroke="#90b3ee"
                  stroke-opacity="0.55"
                  stroke-width="1.15"
                  stroke-linecap="round"
                />
              </g>

              <!-- Plump white lounging body -->
              <ellipse
                cx="120"
                cy="118"
                rx="30"
                ry="21"
                fill="url(#cb-fur)"
                stroke="#6e96de"
                stroke-width="1.6"
              />
              <!-- Gentle sky-blue belly shade -->
              <ellipse cx="120" cy="111" rx="22" ry="9" fill="#c7dcfe" fill-opacity="0.28" />

              <!-- Adorable mochi-squished puppy head -->
              <ellipse
                cx="120"
                cy="82"
                rx="38"
                ry="28.5"
                fill="url(#cb-fur)"
                stroke="#6e96de"
                stroke-width="1.65"
              />
              <!-- Subtle silky crown sheen & lower cheek bounce shade -->
              <ellipse cx="108" cy="64" rx="14" ry="4.5" fill="#ffffff" fill-opacity="0.92" transform="rotate(-12 108 64)" />
              <path
                d="M90 100 C102 109 138 109 150 100 C138 106 102 106 90 100 Z"
                fill="#c7dcfe"
                fill-opacity="0.4"
              />

              <!-- Expressive sky-blue eyes -->
              <g v-if="!isHopping" class="animate-cat-blink">
                <g transform="translate(100 84)">
                  <ellipse cx="0" cy="0" rx="4.9" ry="6.2" fill="url(#cb-eye)" />
                  <path d="M-3.1 2.8 A4.2 3.4 0 0 0 3.1 2.8 A3.8 2 0 0 1 -3.1 2.8 Z" fill="#cbe2ff" fill-opacity="0.72" />
                  <ellipse cx="-1.6" cy="-2.2" rx="1.8" ry="2.1" fill="#ffffff" />
                  <circle cx="1.6" cy="2.6" r="0.9" fill="#eaf3ff" />
                </g>
                <g transform="translate(140 84)">
                  <ellipse cx="0" cy="0" rx="4.9" ry="6.2" fill="url(#cb-eye)" />
                  <path d="M-3.1 2.8 A4.2 3.4 0 0 0 3.1 2.8 A3.8 2 0 0 1 -3.1 2.8 Z" fill="#cbe2ff" fill-opacity="0.72" />
                  <ellipse cx="-1.6" cy="-2.2" rx="1.8" ry="2.1" fill="#ffffff" />
                  <circle cx="1.6" cy="2.6" r="0.9" fill="#eaf3ff" />
                </g>
              </g>

              <!-- Smiling happy ^ ^ eyes when hopping -->
              <g v-else>
                <path
                  d="M93 85 Q100 76 107 85"
                  fill="none"
                  stroke="#3b6ce0"
                  stroke-width="2.5"
                  stroke-linecap="round"
                />
                <path
                  d="M133 85 Q140 76 147 85"
                  fill="none"
                  stroke="#3b6ce0"
                  stroke-width="2.5"
                  stroke-linecap="round"
                />
              </g>

              <!-- Soft peach-pink oval blush -->
              <ellipse
                cx="89"
                cy="92"
                rx="7.2"
                ry="3.8"
                fill="#f89db7"
                :fill-opacity="isHopping ? 0.8 : 0.56"
                class="transition-opacity duration-200"
              />
              <ellipse
                cx="151"
                cy="92"
                rx="7.2"
                ry="3.8"
                fill="#f89db7"
                :fill-opacity="isHopping ? 0.8 : 0.56"
                class="transition-opacity duration-200"
              />

              <!-- Sweet dainty nose & smile -->
              <ellipse cx="120" cy="87.5" rx="2.4" ry="1.5" fill="#7aa1ec" fill-opacity="0.55" />
              <path
                d="M113 92 Q116.5 96.2 120 92.2 Q123.5 96.2 127 92"
                fill="none"
                stroke="#4a75df"
                stroke-width="1.8"
                stroke-linecap="round"
                stroke-linejoin="round"
              />

              <!-- Foreground multi-layered fluffy cloud pillow -->
              <g>
                <path
                  d="M54 148 C41 147 36 135 44 127 C49 121 60 120 67 125 C73 114 91 112 101 120 C110 112 130 112 139 120 C149 112 167 114 173 125 C180 120 191 121 196 127 C204 135 199 147 186 148 C178 156 161 157 148 153 C136 160 104 160 92 153 C79 157 62 156 54 148 Z"
                  fill="url(#cb-cloud-front)"
                  stroke="#7da5f8"
                  stroke-opacity="0.72"
                  stroke-width="1.5"
                  stroke-linejoin="round"
                />
                <!-- Subtle lavender-blue cloud rim shading -->
                <path
                  d="M58 147 C68 152 80 152 92 148 C105 155 135 155 148 148 C160 152 172 152 182 147"
                  fill="none"
                  stroke="#b7cefa"
                  stroke-opacity="0.65"
                  stroke-width="2.4"
                  stroke-linecap="round"
                />
                <path
                  d="M71 130 C77 122 89 121 97 126 M143 126 C151 121 163 122 169 130"
                  fill="none"
                  stroke="#c7dcfe"
                  stroke-opacity="0.55"
                  stroke-width="1.2"
                  stroke-linecap="round"
                />
              </g>

              <!-- Tiny tucked paws resting right on the cloud rim -->
              <ellipse cx="101" cy="127" rx="8" ry="5.4" fill="#ffffff" stroke="#6e96de" stroke-width="1.45" />
              <ellipse cx="139" cy="127" rx="8" ry="5.4" fill="#ffffff" stroke="#6e96de" stroke-width="1.45" />
              <path d="M98 126.5 L98 129.5 M104 126.5 L104 129.5 M136 126.5 L136 129.5 M142 126.5 L142 129.5" stroke="#b3cdfa" stroke-width="0.9" stroke-linecap="round" />
            </g>

            <!-- Click burst of twinkling pastel stars -->
            <g v-if="isHopping" :key="hopCount" aria-hidden="true">
              <path
                class="animate-cat-heart"
                d="M72 34 L74.5 40 L80.5 42.5 L74.5 45 L72 51 L69.5 45 L63.5 42.5 L69.5 40 Z"
                fill="#7da5f8"
              />
              <path
                class="animate-cat-heart"
                style="animation-delay: 110ms"
                d="M170 30 L172.5 36 L178.5 38.5 L172.5 41 L170 47 L167.5 41 L161.5 38.5 L167.5 36 Z"
                fill="#d5b2fa"
              />
              <path
                class="animate-cat-heart"
                style="animation-delay: 200ms"
                d="M120 18 L122.5 23 L127.5 25.5 L122.5 28 L120 33 L117.5 28 L112.5 25.5 L117.5 23 Z"
                fill="#fae3a2"
              />
              <circle class="animate-cat-heart" style="animation-delay: 160ms" cx="96" cy="28" r="2.8" fill="#f8a4bc" />
              <circle class="animate-cat-heart" style="animation-delay: 260ms" cx="146" cy="26" r="2.5" fill="#9dc2fc" />
            </g>
          </g>
        </svg>

        <div class="mt-2 flex items-center justify-center gap-2 text-xs text-muted">
          <UIcon name="i-lucide-sparkles" class="size-3.5 text-secondary" />
          <span>{{ messages.interests.cloudBuddy.hint }}</span>
        </div>
      </button>
    </div>

    <p class="mt-3 text-sm text-toned leading-relaxed">
      {{ messages.interests.cloudBuddy.desc }}
    </p>
  </article>
</template>
