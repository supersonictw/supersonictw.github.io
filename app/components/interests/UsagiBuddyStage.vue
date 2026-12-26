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
        class="group relative w-full max-w-[270px] rounded-xl border border-muted bg-muted/45 px-4 pt-5 pb-3 transition-all duration-200 hover:border-warning/50 focus:outline-none focus-visible:ring-2 focus-visible:ring-warning cursor-pointer"
        :aria-label="`${messages.interests.usagi.title} - ${messages.interests.usagi.hint}`"
        @click="handleCheer"
      >
        <div
          class="pointer-events-none absolute top-2.5 right-3 z-10 transition-opacity duration-200"
          :class="isExcited ? 'opacity-100' : 'opacity-0'"
          aria-live="polite"
        >
          <span
            class="inline-block rounded-full border border-warning/40 bg-elevated/95 px-2.5 py-0.5 text-xs font-stage font-bold text-warning shadow-sm"
          >
            {{ messages.interests.usagi.cheer }}
          </span>
        </div>

        <svg
          viewBox="0 0 200 175"
          class="mx-auto w-full max-w-[210px] h-auto overflow-visible select-none"
          role="img"
          :aria-label="messages.interests.usagi.title"
        >
          <defs>
            <radialGradient id="usagi-fur" cx="50%" cy="38%" r="60%">
              <stop offset="0%" stop-color="#fff9d6" />
              <stop offset="72%" stop-color="#fdeca6" />
              <stop offset="100%" stop-color="#f7dc84" />
            </radialGradient>
            <radialGradient id="usagi-shadow" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stop-color="#dfb96e" stop-opacity="0.34" />
              <stop offset="100%" stop-color="#dfb96e" stop-opacity="0" />
            </radialGradient>
          </defs>

          <ellipse cx="100" cy="155" rx="54" ry="11" fill="url(#usagi-shadow)" />

          <g class="animate-usagi-bounce">
            <g
              class="transition-transform duration-200"
              :class="isExcited ? '-translate-y-3 scale-[1.04]' : ''"
            >
              <g class="animate-usagi-ear-l">
                <path
                  d="M84 68 C78 44 77 20 85 16 C93 13 96 36 94 64 Z"
                  fill="url(#usagi-fur)"
                  stroke="#705c4c"
                  stroke-width="2"
                  stroke-linejoin="round"
                />
                <path
                  d="M86 58 C83 41 83 25 87 23 C91 22 92 38 91 56 Z"
                  fill="#f8b9c4"
                  fill-opacity="0.72"
                />
              </g>

              <g class="animate-usagi-ear-r">
                <path
                  d="M116 68 C122 44 123 20 115 16 C107 13 104 36 106 64 Z"
                  fill="url(#usagi-fur)"
                  stroke="#705c4c"
                  stroke-width="2"
                  stroke-linejoin="round"
                />
                <path
                  d="M114 58 C117 41 117 25 113 23 C109 22 108 38 109 56 Z"
                  fill="#f8b9c4"
                  fill-opacity="0.72"
                />
              </g>

              <circle
                cx="131"
                cy="134"
                r="8"
                fill="#fffdf4"
                stroke="#705c4c"
                stroke-width="1.6"
              />

              <path
                d="M72 114 C69 132 76 149 100 149 C124 149 131 132 128 114 Z"
                fill="url(#usagi-fur)"
                stroke="#705c4c"
                stroke-width="2"
                stroke-linejoin="round"
              />

              <ellipse
                cx="66"
                cy="113"
                rx="9"
                ry="6"
                transform="rotate(-32 66 113)"
                fill="url(#usagi-fur)"
                stroke="#705c4c"
                stroke-width="1.8"
              />
              <ellipse
                cx="134"
                cy="113"
                rx="9"
                ry="6"
                transform="rotate(32 134 113)"
                fill="url(#usagi-fur)"
                stroke="#705c4c"
                stroke-width="1.8"
              />

              <ellipse
                cx="86"
                cy="148"
                rx="9"
                ry="5.5"
                fill="url(#usagi-fur)"
                stroke="#705c4c"
                stroke-width="1.8"
              />
              <ellipse
                cx="114"
                cy="148"
                rx="9"
                ry="5.5"
                fill="url(#usagi-fur)"
                stroke="#705c4c"
                stroke-width="1.8"
              />

              <ellipse
                cx="100"
                cy="89"
                rx="34"
                ry="29"
                fill="url(#usagi-fur)"
                stroke="#705c4c"
                stroke-width="2"
              />

              <g v-if="!isExcited">
                <circle cx="87" cy="87" r="4.5" fill="#3a2f29" />
                <circle cx="85.8" cy="85.4" r="1.6" fill="#ffffff" />
                <circle cx="113" cy="87" r="4.5" fill="#3a2f29" />
                <circle cx="111.8" cy="85.4" r="1.6" fill="#ffffff" />
                <path
                  d="M95 95 Q100 99 105 95"
                  fill="none"
                  stroke="#5b463b"
                  stroke-width="2"
                  stroke-linecap="round"
                />
              </g>

              <g v-else>
                <path
                  d="M81 87 L89 83 L81 91"
                  fill="none"
                  stroke="#3a2f29"
                  stroke-width="2.2"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                />
                <path
                  d="M119 87 L111 83 L119 91"
                  fill="none"
                  stroke="#3a2f29"
                  stroke-width="2.2"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                />
                <path
                  d="M93 93 Q100 105 107 93 Z"
                  fill="#ef7b8f"
                  stroke="#5b463b"
                  stroke-width="1.6"
                  stroke-linejoin="round"
                />
              </g>

              <ellipse
                cx="77"
                cy="95"
                rx="6.5"
                ry="3.6"
                fill="#f79bb0"
                :fill-opacity="isExcited ? 0.78 : 0.45"
                class="transition-opacity duration-200"
              />
              <ellipse
                cx="123"
                cy="95"
                rx="6.5"
                ry="3.6"
                fill="#f79bb0"
                :fill-opacity="isExcited ? 0.78 : 0.45"
                class="transition-opacity duration-200"
              />

              <path
                d="M82 77 Q87 74 91 77"
                fill="none"
                stroke="#705c4c"
                stroke-width="1.6"
                stroke-linecap="round"
              />
              <path
                d="M109 77 Q113 74 118 77"
                fill="none"
                stroke="#705c4c"
                stroke-width="1.6"
                stroke-linecap="round"
              />
            </g>

            <g v-if="isExcited" :key="cheerCount" aria-hidden="true">
              <path
                class="animate-cat-heart"
                d="M52 46 L54.5 52 L60.5 54.5 L54.5 57 L52 63 L49.5 57 L43.5 54.5 L49.5 52 Z"
                fill="#f59e0b"
              />
              <path
                class="animate-cat-heart"
                style="animation-delay: 110ms"
                d="M148 44 L150.5 50 L156.5 52.5 L150.5 55 L148 61 L145.5 55 L139.5 52.5 L145.5 50 Z"
                fill="#f76d85"
              />
              <path
                class="animate-cat-heart"
                style="animation-delay: 200ms"
                d="M100 10 L102 15 L107 17 L102 19 L100 24 L98 19 L93 17 L98 15 Z"
                fill="#9dc2fc"
              />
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
