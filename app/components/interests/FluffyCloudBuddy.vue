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
  }, 1100)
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
        class="group relative w-full max-w-[270px] rounded-xl border border-muted bg-muted/45 px-4 pt-5 pb-3 transition-all duration-200 hover:border-secondary/40 focus:outline-none focus-visible:ring-2 focus-visible:ring-secondary cursor-pointer"
        :aria-label="`${messages.interests.cloudBuddy.title} - ${messages.interests.cloudBuddy.hint}`"
        @click="handleHop"
      >
        <div
          class="pointer-events-none absolute top-2.5 right-3 z-10 transition-opacity duration-200"
          :class="isHopping ? 'opacity-100' : 'opacity-0'"
          aria-live="polite"
        >
          <span
            class="inline-block rounded-full border border-secondary/35 bg-elevated/95 px-2.5 py-0.5 text-xs font-stage text-secondary shadow-sm"
          >
            {{ messages.interests.cloudBuddy.happy }}
          </span>
        </div>

        <svg
          viewBox="0 0 200 175"
          class="mx-auto w-full max-w-[210px] h-auto overflow-visible select-none"
          role="img"
          :aria-label="messages.interests.cloudBuddy.title"
        >
          <defs>
            <linearGradient id="cloud-pillow" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stop-color="#ffffff" />
              <stop offset="100%" stop-color="#dbe9ff" />
            </linearGradient>
            <linearGradient id="buddy-fur" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stop-color="#ffffff" />
              <stop offset="100%" stop-color="#f2f7ff" />
            </linearGradient>
          </defs>

          <ellipse
            cx="100"
            cy="158"
            rx="56"
            ry="8"
            fill="#7da5f8"
            fill-opacity="0.16"
          />

          <g class="animate-cloud-float">
            <g
              class="transition-transform duration-300"
              :class="isHopping ? '-translate-y-2.5 scale-[1.03]' : ''"
            >
              <g class="animate-ear-left">
                <path
                  d="M72 78 C52 72 28 80 18 96 C12 106 18 118 32 118 C48 118 65 104 75 93 Z"
                  fill="url(#buddy-fur)"
                  stroke="#9dc2fc"
                  stroke-width="1.6"
                  stroke-linejoin="round"
                />
              </g>

              <g class="animate-ear-right">
                <path
                  d="M128 78 C148 72 172 80 182 96 C188 106 182 118 168 118 C152 118 135 104 125 93 Z"
                  fill="url(#buddy-fur)"
                  stroke="#9dc2fc"
                  stroke-width="1.6"
                  stroke-linejoin="round"
                />
              </g>

              <ellipse
                cx="100"
                cy="112"
                rx="26"
                ry="18"
                fill="url(#buddy-fur)"
                stroke="#9dc2fc"
                stroke-width="1.5"
              />

              <circle
                cx="126"
                cy="114"
                r="8.5"
                fill="url(#buddy-fur)"
                stroke="#9dc2fc"
                stroke-width="1.4"
              />
              <path
                d="M124 114 C124 111.5 128 111.5 128 114.5 C128 116.5 125.5 117 124.5 115.5"
                fill="none"
                stroke="#9dc2fc"
                stroke-width="1.2"
                stroke-linecap="round"
              />

              <ellipse
                cx="100"
                cy="80"
                rx="32"
                ry="25"
                fill="url(#buddy-fur)"
                stroke="#9dc2fc"
                stroke-width="1.6"
              />

              <g v-if="!isHopping">
                <ellipse cx="86" cy="82" rx="4.2" ry="5.5" fill="#4f7be8" />
                <circle cx="84.8" cy="80" r="1.5" fill="#ffffff" />
                <ellipse cx="114" cy="82" rx="4.2" ry="5.5" fill="#4f7be8" />
                <circle cx="112.8" cy="80" r="1.5" fill="#ffffff" />
              </g>

              <g v-else>
                <path
                  d="M80 83 Q86 76 92 83"
                  fill="none"
                  stroke="#4f7be8"
                  stroke-width="2.4"
                  stroke-linecap="round"
                />
                <path
                  d="M108 83 Q114 76 120 83"
                  fill="none"
                  stroke="#4f7be8"
                  stroke-width="2.4"
                  stroke-linecap="round"
                />
              </g>

              <ellipse cx="77" cy="90" rx="6" ry="3.2" fill="#f7a4ba" fill-opacity="0.65" />
              <ellipse cx="123" cy="90" rx="6" ry="3.2" fill="#f7a4ba" fill-opacity="0.65" />

              <path
                d="M95 88 Q100 92.5 105 88"
                fill="none"
                stroke="#4f7be8"
                stroke-width="1.8"
                stroke-linecap="round"
              />

              <path
                d="M52 132 C42 132 36 124 41 116 C45 109 55 108 61 112 C66 102 82 100 91 108 C99 101 115 103 121 111 C130 105 144 109 147 118 C156 118 161 128 153 134 C149 138 140 139 130 139 L66 139 C58 139 54 136 52 132 Z"
                fill="url(#cloud-pillow)"
                stroke="#9dc2fc"
                stroke-opacity="0.65"
                stroke-width="1.4"
              />

              <ellipse cx="86" cy="117" rx="7" ry="4.8" fill="#ffffff" stroke="#9dc2fc" stroke-width="1.3" />
              <ellipse cx="114" cy="117" rx="7" ry="4.8" fill="#ffffff" stroke="#9dc2fc" stroke-width="1.3" />
            </g>

            <g v-if="isHopping" :key="hopCount" aria-hidden="true">
              <path
                class="animate-cat-heart"
                d="M64 38 L66 43 L71 45 L66 47 L64 52 L62 47 L57 45 L62 43 Z"
                fill="#9dc2fc"
              />
              <path
                class="animate-cat-heart"
                style="animation-delay: 120ms"
                d="M138 35 L140 40 L145 42 L140 44 L138 49 L136 44 L131 42 L136 40 Z"
                fill="#d5b2fa"
              />
              <path
                class="animate-cat-heart"
                style="animation-delay: 220ms"
                d="M100 24 L102 28 L106 30 L102 32 L100 36 L98 32 L94 30 L98 28 Z"
                fill="#dfb96e"
              />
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
