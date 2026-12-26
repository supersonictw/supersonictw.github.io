<script setup lang="ts">
const { messages } = useSiteLocale()

const petCount = ref(0)
const isPetting = ref(false)
let petTimer: ReturnType<typeof setTimeout> | null = null

function handlePet() {
  petCount.value += 1
  isPetting.value = true
  if (petTimer) {
    clearTimeout(petTimer)
  }
  petTimer = setTimeout(() => {
    isPetting.value = false
    petTimer = null
  }, 1200)
}

onBeforeUnmount(() => {
  if (petTimer) {
    clearTimeout(petTimer)
  }
})
</script>

<template>
  <article
    class="relative flex flex-col justify-between overflow-hidden bg-elevated/85 border border-default p-6 transition-colors duration-200 hover:border-accented"
  >
    <div class="absolute top-0 inset-x-0 h-[2px] bg-primary" aria-hidden="true" />

    <div class="flex flex-wrap items-center justify-between gap-2 mb-3">
      <div class="flex items-center gap-2">
        <UIcon name="i-lucide-cat" class="size-4.5 text-primary" />
        <h3 class="font-stage text-lg font-bold tracking-wide text-highlighted">
          {{ messages.interests.ragdoll.title }}
        </h3>
      </div>
      <UBadge
        :label="messages.interests.ragdoll.sub"
        color="primary"
        variant="subtle"
        size="sm"
        class="rounded-full font-stage"
      />
    </div>

    <div class="relative my-2 flex flex-col items-center">
      <button
        type="button"
        class="group relative w-full max-w-[270px] rounded-xl border border-muted bg-muted/45 px-4 pt-5 pb-3 transition-all duration-200 hover:border-primary/40 focus:outline-none focus-visible:ring-2 focus-visible:ring-primary cursor-pointer"
        :aria-label="`${messages.interests.ragdoll.title} - ${messages.interests.ragdoll.hint}`"
        @click="handlePet"
      >
        <div
          class="pointer-events-none absolute top-2.5 right-3 z-10 transition-opacity duration-200"
          :class="isPetting ? 'opacity-100' : 'opacity-0'"
          aria-live="polite"
        >
          <span
            class="inline-block rounded-full border border-primary/30 bg-elevated/95 px-2.5 py-0.5 text-xs font-stage text-primary shadow-sm"
          >
            {{ messages.interests.ragdoll.purr }}
          </span>
        </div>

        <svg
          viewBox="0 0 220 185"
          class="mx-auto w-full max-w-[220px] h-auto overflow-visible select-none"
          role="img"
          :aria-label="messages.interests.ragdoll.title"
        >
          <defs>
            <linearGradient id="ragdoll-cushion" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stop-color="#9dc2fc" stop-opacity="0.32" />
              <stop offset="55%" stop-color="#be8af1" stop-opacity="0.24" />
              <stop offset="100%" stop-color="#7da5f8" stop-opacity="0.28" />
            </linearGradient>
            <radialGradient id="ragdoll-fur" cx="50%" cy="38%" r="60%">
              <stop offset="0%" stop-color="#fffdf9" />
              <stop offset="72%" stop-color="#f4eee5" />
              <stop offset="100%" stop-color="#e4dad0" />
            </radialGradient>
            <linearGradient id="ragdoll-point" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stop-color="#6b5e63" />
              <stop offset="100%" stop-color="#8c7d82" />
            </linearGradient>
            <radialGradient id="ragdoll-eye" cx="50%" cy="42%" r="55%">
              <stop offset="0%" stop-color="#b8d6ff" />
              <stop offset="52%" stop-color="#6b9af4" />
              <stop offset="100%" stop-color="#3a5dc8" />
            </radialGradient>
          </defs>

          <ellipse
            cx="110"
            cy="158"
            rx="80"
            ry="18"
            fill="url(#ragdoll-cushion)"
            stroke="#9dc2fc"
            stroke-opacity="0.4"
            stroke-width="1.2"
          />

          <g class="animate-cat-tail">
            <path
              d="M154 138 C178 138 196 120 194 98 C192 84 180 78 171 86 C164 93 171 106 164 118 C159 125 152 128 148 132 Z"
              fill="url(#ragdoll-point)"
            />
            <path
              d="M188 94 C191 106 184 120 171 128"
              fill="none"
              stroke="#ebe3db"
              stroke-opacity="0.45"
              stroke-width="4"
              stroke-linecap="round"
            />
          </g>

          <g
            class="animate-cat-breathe transition-transform duration-200"
            :class="isPetting ? 'scale-[1.02]' : ''"
          >
            <ellipse
              cx="110"
              cy="132"
              rx="50"
              ry="31"
              fill="url(#ragdoll-fur)"
              stroke="#9a8b8e"
              stroke-opacity="0.28"
              stroke-width="1.2"
            />

            <ellipse
              cx="110"
              cy="121"
              rx="35"
              ry="18"
              fill="#8f8186"
              fill-opacity="0.16"
            />

            <path
              d="M84 114 Q96 130 110 124 Q124 130 136 114 Q126 138 110 140 Q94 138 84 114 Z"
              fill="#fffdf9"
            />

            <ellipse cx="88" cy="154" rx="14" ry="8.5" fill="url(#ragdoll-point)" />
            <ellipse cx="132" cy="154" rx="14" ry="8.5" fill="url(#ragdoll-point)" />
            <ellipse cx="86" cy="156" rx="5" ry="2.5" fill="#fffdf9" fill-opacity="0.7" />
            <ellipse cx="134" cy="156" rx="5" ry="2.5" fill="#fffdf9" fill-opacity="0.7" />

            <g>
              <path d="M74 68 L62 34 Q78 40 93 53 Z" fill="url(#ragdoll-point)" />
              <path d="M75 62 L68 42 Q78 46 87 54 Z" fill="#e8bfc8" fill-opacity="0.75" />
            </g>

            <g class="animate-cat-ear">
              <path d="M127 53 Q142 40 158 34 L146 68 Z" fill="url(#ragdoll-point)" />
              <path d="M133 54 Q142 46 152 42 L145 62 Z" fill="#e8bfc8" fill-opacity="0.75" />
            </g>

            <path
              d="M66 86 C65 62 84 48 110 48 C136 48 155 62 154 86 C158 93 153 102 145 106 C137 115 124 119 110 119 C96 119 83 115 75 106 C67 102 62 93 66 86 Z"
              fill="url(#ragdoll-fur)"
              stroke="#9a8b8e"
              stroke-opacity="0.28"
              stroke-width="1.2"
            />

            <path
              d="M73 72 C76 58 90 52 103 55 C101 68 95 79 84 85 C76 86 71 80 73 72 Z"
              fill="#7c6e73"
              fill-opacity="0.46"
            />
            <path
              d="M147 72 C144 58 130 52 117 55 C119 68 125 79 136 85 C144 86 149 80 147 72 Z"
              fill="#7c6e73"
              fill-opacity="0.46"
            />

            <path
              d="M110 56 L99 88 Q110 94 121 88 Z"
              fill="#fffdf9"
              fill-opacity="0.92"
            />

            <g v-if="!isPetting" class="animate-cat-blink">
              <circle cx="92" cy="83" r="9.5" fill="url(#ragdoll-eye)" />
              <circle cx="92" cy="83" r="4.6" fill="#182242" />
              <circle cx="89" cy="79.5" r="2.7" fill="#ffffff" />
              <circle cx="95" cy="86.5" r="1.4" fill="#e3eeff" />

              <circle cx="128" cy="83" r="9.5" fill="url(#ragdoll-eye)" />
              <circle cx="128" cy="83" r="4.6" fill="#182242" />
              <circle cx="125" cy="79.5" r="2.7" fill="#ffffff" />
              <circle cx="131" cy="86.5" r="1.4" fill="#e3eeff" />
            </g>

            <g v-else>
              <path
                d="M84 85 Q92 76 100 85"
                fill="none"
                stroke="#4a3f44"
                stroke-width="2.8"
                stroke-linecap="round"
              />
              <path
                d="M120 85 Q128 76 136 85"
                fill="none"
                stroke="#4a3f44"
                stroke-width="2.8"
                stroke-linecap="round"
              />
            </g>

            <ellipse
              cx="80"
              cy="95"
              rx="7.5"
              ry="4"
              fill="#f48ca3"
              :fill-opacity="isPetting ? 0.68 : 0.24"
              class="transition-opacity duration-200"
            />
            <ellipse
              cx="140"
              cy="95"
              rx="7.5"
              ry="4"
              fill="#f48ca3"
              :fill-opacity="isPetting ? 0.68 : 0.24"
              class="transition-opacity duration-200"
            />

            <polygon points="107,92 113,92 110,96" fill="#d98b9b" />
            <path
              d="M103 98 Q106.5 102 110 98 Q113.5 102 117 98"
              fill="none"
              stroke="#5c4f54"
              stroke-width="1.8"
              stroke-linecap="round"
              stroke-linejoin="round"
            />

            <g stroke="#9a8b8e" stroke-opacity="0.52" stroke-width="1.1" stroke-linecap="round">
              <line x1="62" y1="90" x2="77" y2="92" />
              <line x1="60" y1="97" x2="76" y2="97" />
              <line x1="158" y1="90" x2="143" y2="92" />
              <line x1="160" y1="97" x2="144" y2="97" />
            </g>
          </g>

          <g v-if="isPetting" :key="petCount" aria-hidden="true">
            <path
              class="animate-cat-heart"
              d="M90 36 C90 32.5 85.5 31 83.5 34 C81.5 31 77 32.5 77 36 C77 40 83.5 43.5 83.5 43.5 C83.5 43.5 90 40 90 36 Z"
              fill="#f76d85"
            />
            <path
              class="animate-cat-heart"
              style="animation-delay: 140ms"
              d="M144 33 C144 30 140.5 29 139 31.4 C137.5 29 134 30 134 33 C134 36.2 139 39 139 39 C139 39 144 36.2 144 33 Z"
              fill="#9dc2fc"
            />
            <path
              class="animate-cat-heart"
              style="animation-delay: 240ms"
              d="M110 21 L112 26 L117 28 L112 30 L110 35 L108 30 L103 28 L108 26 Z"
              fill="#dfb96e"
            />
          </g>
        </svg>

        <div class="mt-2 flex items-center justify-center gap-2 text-xs text-muted">
          <UIcon name="i-lucide-heart" class="size-3.5 text-primary" />
          <span v-if="petCount === 0">{{ messages.interests.ragdoll.hint }}</span>
          <span v-else class="font-medium text-toned">
            {{ messages.interests.ragdoll.petCount }} {{ petCount }}
          </span>
        </div>
      </button>
    </div>

    <p class="mt-3 text-sm text-toned leading-relaxed">
      {{ messages.interests.ragdoll.desc }}
    </p>
  </article>
</template>
