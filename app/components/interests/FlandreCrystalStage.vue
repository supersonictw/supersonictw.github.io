<script setup lang="ts">
const { messages } = useSiteLocale()

const glowCount = ref(0)
const isGlowing = ref(false)
let glowTimer: ReturnType<typeof setTimeout> | null = null

const crystals = [
  { id: 1, x: 22.5, stemY1: 52, stemY2: 61, topY: 60, midY: 77, botY: 94, base: '#5CE1E6', hi: '#B0F7FA', deep: '#24A6B2', delay: '0s' },
  { id: 2, x: 38.5, stemY1: 38, stemY2: 47, topY: 46, midY: 63, botY: 80, base: '#3876F2', hi: '#94BAFF', deep: '#1D47B5', delay: '0.26s' },
  { id: 3, x: 54.5, stemY1: 25, stemY2: 35, topY: 34, midY: 51, botY: 68, base: '#8C52FF', hi: '#C9A8FF', deep: '#5B25C9', delay: '0.52s' },
  { id: 4, x: 71.5, stemY1: 25, stemY2: 36, topY: 35, midY: 52, botY: 69, base: '#FF66C4', hi: '#FFB5E4', deep: '#C22687', delay: '0.78s' },
  { id: 5, x: 87.5, stemY1: 40, stemY2: 52, topY: 51, midY: 68, botY: 85, base: '#FF914D', hi: '#FFCBA8', deep: '#C9541C', delay: '1.04s' },
  { id: 6, x: 103.5, stemY1: 56, stemY2: 68, topY: 67, midY: 84, botY: 101, base: '#FFDE59', hi: '#FFF2B2', deep: '#C99B16', delay: '1.30s' },
  { id: 7, x: 119.5, stemY1: 73, stemY2: 84, topY: 83, midY: 100, botY: 117, base: '#7ED957', hi: '#C2F2AB', deep: '#3E9620', delay: '1.56s' },
  { id: 8, x: 135.5, stemY1: 89, stemY2: 100, topY: 99, midY: 116, botY: 133, base: '#5CE1E6', hi: '#B0F7FA', deep: '#24A6B2', delay: '1.82s' }
]

const roseRays = Array.from({ length: 12 }, (_, idx) => {
  const angle = (idx * 30 * Math.PI) / 180
  return {
    id: idx,
    x1: (108 + Math.cos(angle) * 20).toFixed(1),
    y1: (104 + Math.sin(angle) * 20).toFixed(1),
    x2: (108 + Math.cos(angle) * 68).toFixed(1),
    y2: (104 + Math.sin(angle) * 68).toFixed(1)
  }
})

function handleRefract() {
  glowCount.value += 1
  isGlowing.value = true
  if (glowTimer) {
    clearTimeout(glowTimer)
  }
  glowTimer = setTimeout(() => {
    isGlowing.value = false
    glowTimer = null
  }, 1350)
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
        class="group relative w-full max-w-[420px] rounded-xl border border-muted bg-muted/45 px-3 pt-3.5 pb-3 transition-all duration-200 hover:border-secondary/45 focus:outline-none focus-visible:ring-2 focus-visible:ring-secondary cursor-pointer"
        :aria-label="`${messages.interests.flandre.title} - ${messages.interests.flandre.hint}`"
        @click="handleRefract"
      >
        <div
          class="pointer-events-none absolute top-5 right-5 z-10 transition-opacity duration-200"
          :class="isGlowing ? 'opacity-100' : 'opacity-0'"
          aria-live="polite"
        >
          <span
            class="inline-block rounded-full border border-secondary/45 bg-elevated/95 px-2.5 py-0.5 text-xs font-stage text-secondary shadow-sm"
          >
            {{ messages.interests.flandre.glow }}
          </span>
        </div>

        <svg
          viewBox="0 0 340 205"
          class="mx-auto w-full max-w-[380px] h-auto overflow-visible select-none"
          role="img"
          :aria-label="messages.interests.flandre.title"
        >
          <defs>
            <clipPath id="fl-stage-clip">
              <rect x="6" y="6" width="328" height="193" rx="14" />
            </clipPath>
            <linearGradient id="fl-bg" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stop-color="#17102a" />
              <stop offset="48%" stop-color="#2c1539" />
              <stop offset="100%" stop-color="#130f27" />
            </linearGradient>
            <radialGradient id="fl-rose-glow" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stop-color="#ff6699" stop-opacity="0.46" />
              <stop offset="45%" stop-color="#8c52ff" stop-opacity="0.24" />
              <stop offset="100%" stop-color="#1a112b" stop-opacity="0" />
            </radialGradient>
            <radialGradient id="fl-wing-halo" cx="56%" cy="44%" r="50%">
              <stop offset="0%" stop-color="#ff66c4" stop-opacity="0.28" />
              <stop offset="45%" stop-color="#5ce1e6" stop-opacity="0.18" />
              <stop offset="100%" stop-color="#17102a" stop-opacity="0" />
            </radialGradient>
            <linearGradient id="fl-beam" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stop-color="#ff66c4" stop-opacity="0.16" />
              <stop offset="50%" stop-color="#8c52ff" stop-opacity="0.09" />
              <stop offset="100%" stop-color="#5ce1e6" stop-opacity="0" />
            </linearGradient>
            <linearGradient id="fl-hair" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stop-color="#fff0a6" />
              <stop offset="52%" stop-color="#f0c354" />
              <stop offset="100%" stop-color="#c48a28" />
            </linearGradient>
            <linearGradient id="fl-crimson" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stop-color="#db355a" />
              <stop offset="100%" stop-color="#7c152d" />
            </linearGradient>
            <linearGradient id="fl-cap" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stop-color="#fffaf5" />
              <stop offset="100%" stop-color="#e3d6ec" />
            </linearGradient>
            <linearGradient id="fl-skin" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stop-color="#fff4ee" />
              <stop offset="100%" stop-color="#f3d2ca" />
            </linearGradient>
            <radialGradient id="fl-eye" cx="50%" cy="40%" r="58%">
              <stop offset="0%" stop-color="#69091d" />
              <stop offset="48%" stop-color="#db2649" />
              <stop offset="85%" stop-color="#ff7a92" />
              <stop offset="100%" stop-color="#ffc1cc" />
            </radialGradient>
            <linearGradient id="fl-gold-frame" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stop-color="#f5dca0" />
              <stop offset="50%" stop-color="#c79647" />
              <stop offset="100%" stop-color="#f2cf84" />
            </linearGradient>
            <filter id="fl-prism-glow" x="-30%" y="-30%" width="160%" height="160%">
              <feGaussianBlur stdDeviation="2.8" result="blur" />
              <feComposite in="SourceGraphic" in2="blur" operator="over" />
            </filter>
            <filter id="fl-soft-glow" x="-40%" y="-40%" width="180%" height="180%">
              <feGaussianBlur stdDeviation="4" result="blur" />
              <feComposite in="SourceGraphic" in2="blur" operator="over" />
            </filter>
          </defs>

          <!-- Framed Scarlet Devil Mansion twilight vignette -->
          <g clip-path="url(#fl-stage-clip)">
            <rect x="6" y="6" width="328" height="193" fill="url(#fl-bg)" />

            <!-- Ambient prism glow washes -->
            <circle cx="108" cy="104" r="92" fill="url(#fl-rose-glow)" />
            <circle
              cx="222"
              cy="96"
              r="116"
              fill="url(#fl-wing-halo)"
              :fill-opacity="isGlowing ? 1 : 0.72"
              class="transition-opacity duration-300"
            />

            <!-- Diagonal stained-glass light shafts -->
            <polygon points="150,6 226,6 320,199 218,199" fill="url(#fl-beam)" />
            <polygon points="22,6 68,6 146,199 66,199" fill="#ff66c4" fill-opacity="0.05" />

            <!-- Gothic Rose Window Filigree Arch behind Flandre -->
            <g transform="translate(0 0)">
              <path
                d="M36 199 L36 108 A72 72 0 0 1 180 108 L180 199"
                fill="#1d112b"
                fill-opacity="0.48"
                stroke="#dfb96e"
                stroke-opacity="0.44"
                stroke-width="1.4"
              />
              <circle
                cx="108"
                cy="104"
                r="68"
                fill="none"
                stroke="#dfb96e"
                stroke-opacity="0.34"
                stroke-width="1.2"
              />
              <circle
                cx="108"
                cy="104"
                r="52"
                fill="none"
                stroke="#ff91b8"
                stroke-opacity="0.22"
                stroke-width="1"
                stroke-dasharray="3 4"
              />
              <circle
                cx="108"
                cy="104"
                r="34"
                fill="none"
                stroke="#dfb96e"
                stroke-opacity="0.3"
                stroke-width="0.9"
              />
              <g stroke="#dfb96e" stroke-opacity="0.22" stroke-width="0.9">
                <line
                  v-for="ray in roseRays"
                  :key="`ray-${ray.id}`"
                  :x1="ray.x1"
                  :y1="ray.y1"
                  :x2="ray.x2"
                  :y2="ray.y2"
                />
              </g>
              <!-- Gothic trefoil dots along outer rose circle -->
              <circle cx="108" cy="40" r="3" fill="#ff6699" fill-opacity="0.45" />
              <circle cx="64" cy="58" r="2.4" fill="#8c52ff" fill-opacity="0.5" />
              <circle cx="152" cy="58" r="2.4" fill="#5ce1e6" fill-opacity="0.5" />
            </g>

            <!-- Subtle left crimson curtain drape accent -->
            <path
              d="M6 6 L44 6 C34 42 22 76 16 122 L6 122 Z"
              fill="#5d1428"
              fill-opacity="0.58"
            />
            <path
              d="M44 6 C34 42 22 76 16 122"
              fill="none"
              stroke="#dfb96e"
              stroke-opacity="0.42"
              stroke-width="1"
            />

            <!-- Ambient twinkling dust motes -->
            <g aria-hidden="true">
              <path class="animate-twinkle-soft" style="--tw-dur: 2.6s" d="M294 34 L296 39 L301 41 L296 43 L294 48 L292 43 L287 41 L292 39 Z" fill="#5ce1e6" />
              <path class="animate-twinkle-soft" style="--tw-dur: 3.1s; animation-delay: -1.1s" d="M46 36 L47.5 39.5 L51 41 L47.5 42.5 L46 46 L44.5 42.5 L41 41 L44.5 39.5 Z" fill="#ffde59" />
              <path class="animate-twinkle-soft" style="--tw-dur: 2.9s; animation-delay: -1.7s" d="M226 172 L227.5 175.5 L231 177 L227.5 178.5 L226 182 L224.5 178.5 L221 177 L224.5 175.5 Z" fill="#ff66c4" />
              <circle class="animate-twinkle-soft" style="--tw-dur: 2.3s" cx="192" cy="30" r="1.5" fill="#fff2b2" />
              <circle class="animate-twinkle-soft" style="--tw-dur: 3.4s; animation-delay: -0.9s" cx="312" cy="96" r="1.7" fill="#c9a8ff" />
            </g>

            <!-- Iconic 8-Crystal Rainbow Wing (derived from wing.svg) -->
            <g class="animate-flandre-wing" style="transform-origin: 126px 104px; transform-box: view-box;">
              <g
                class="transition-transform duration-300 ease-out"
                :class="isGlowing ? 'scale-[1.035]' : ''"
                style="transform-origin: 210px 84px; transform-box: view-box;"
              >
                <g transform="translate(120 14) scale(1.18)">
                  <!-- Stem connectors & jewel mounts -->
                  <g stroke="#2a2236" stroke-width="2.1" stroke-linecap="butt">
                    <line
                      v-for="c in crystals"
                      :key="`stem-${c.id}`"
                      :x1="c.x"
                      :y1="c.stemY1"
                      :x2="c.x"
                      :y2="c.stemY2"
                    />
                  </g>

                  <!-- Wing frame branch with subtle rim sheen -->
                  <polygon
                    points="2,66 64,14 166,115 103,56 64,21 8,70"
                    fill="#1c1626"
                    stroke="#d2c3f0"
                    stroke-opacity="0.44"
                    stroke-width="0.9"
                    stroke-linejoin="round"
                  />
                  <polyline
                    points="7,63 64,16 158,108"
                    fill="none"
                    stroke="#f7e9ff"
                    stroke-opacity="0.28"
                    stroke-width="0.8"
                  />

                  <!-- 8 Multi-Faceted Glowing Rainbow Crystal Prisms -->
                  <g filter="url(#fl-prism-glow)">
                    <g
                      v-for="c in crystals"
                      :key="`gem-${c.id}`"
                      class="animate-prism-pulse"
                      :style="{ animationDelay: c.delay }"
                    >
                      <!-- Tiny gold mounting cap -->
                      <circle :cx="c.x" :cy="c.topY" r="1.4" fill="#fae3a2" />
                      <!-- Outer diamond body -->
                      <polygon
                        :points="`${c.x},${c.topY} ${c.x + 7.2},${c.midY} ${c.x},${c.botY} ${c.x - 7.2},${c.midY}`"
                        :fill="c.base"
                      />
                      <!-- Deep bottom-right stained glass facet -->
                      <polygon
                        :points="`${c.x},${c.midY} ${c.x + 7.2},${c.midY} ${c.x},${c.botY}`"
                        :fill="c.deep"
                        fill-opacity="0.85"
                      />
                      <!-- Saturated bottom-left facet -->
                      <polygon
                        :points="`${c.x},${c.midY} ${c.x - 7.2},${c.midY} ${c.x},${c.botY}`"
                        :fill="c.deep"
                        fill-opacity="0.4"
                      />
                      <!-- Bright top-right highlight facet -->
                      <polygon
                        :points="`${c.x},${c.topY} ${c.x + 7.2},${c.midY} ${c.x},${c.midY}`"
                        :fill="c.hi"
                        fill-opacity="0.92"
                      />
                      <!-- Inner specular bevel line -->
                      <polygon
                        :points="`${c.x},${c.topY + 4} ${c.x + 3.2},${c.midY} ${c.x},${c.botY - 4} ${c.x - 3.2},${c.midY}`"
                        fill="#ffffff"
                        fill-opacity="0.22"
                      />
                      <!-- Crisp dark leadframe border -->
                      <polygon
                        :points="`${c.x},${c.topY} ${c.x + 7.2},${c.midY} ${c.x},${c.botY} ${c.x - 7.2},${c.midY}`"
                        fill="none"
                        stroke="#231c2e"
                        stroke-width="0.7"
                      />
                      <circle :cx="c.x + 1.5" :cy="c.midY - 5" r="1.15" fill="#ffffff" fill-opacity="0.92" />
                    </g>
                  </g>
                </g>
              </g>
            </g>

            <!-- Click refraction ring flare -->
            <circle
              v-if="isGlowing"
              :key="`ring-${glowCount}`"
              cx="216"
              cy="96"
              r="36"
              fill="none"
              stroke="#ff66c4"
              stroke-opacity="0.72"
              stroke-width="1.8"
              class="animate-ripple-burst"
            />

            <!-- Stylized Flandre Scarlet Figure (bust-to-waist composition) -->
            <g transform="translate(4 2)">
              <!-- Wing-root anchor shadow behind shoulders -->
              <ellipse cx="116" cy="140" rx="18" ry="12" fill="#17102a" fill-opacity="0.55" />

              <!-- Back golden hair silhouette -->
              <path
                d="M72 86 C64 108 62 134 68 158 C78 164 128 164 136 154 C140 130 136 106 128 84 Z"
                fill="#b87c24"
                stroke="#4d2d18"
                stroke-width="1.1"
              />

              <!-- Iconic golden side ponytail with crimson bow (viewer left) -->
              <g class="animate-ponytail-sway" style="transform-origin: 70px 92px; transform-box: view-box;">
                <path
                  d="M72 90 C54 94 42 112 46 134 C48 148 40 162 48 172 C57 166 64 150 62 134 C66 122 72 108 75 96 Z"
                  fill="url(#fl-hair)"
                  stroke="#5e3a1c"
                  stroke-width="1.15"
                  stroke-linejoin="round"
                />
                <path
                  d="M64 102 C54 114 52 130 55 148"
                  fill="none"
                  stroke="#fff5c4"
                  stroke-opacity="0.58"
                  stroke-width="1.8"
                  stroke-linecap="round"
                />
                <!-- Ponytail crimson bow -->
                <path d="M70 91 C63 83 55 86 58 94 C61 98 67 96 70 93 Z" fill="url(#fl-crimson)" stroke="#4f0d1e" stroke-width="0.9" />
                <path d="M70 92 C74 85 78 88 76 96 C74 99 71 97 70 94 Z" fill="url(#fl-crimson)" stroke="#4f0d1e" stroke-width="0.9" />
                <path d="M68 95 L58 108 L64 109 Z" fill="#c72b4e" />
                <path d="M71 95 L74 110 L68 109 Z" fill="#a81d3c" />
                <circle cx="70" cy="93" r="2.6" fill="#ff738e" stroke="#4f0d1e" stroke-width="0.8" />
              </g>

              <!-- Classic Scarlet Devil Mansion outfit -->
              <g>
                <!-- Puffed white blouse sleeves -->
                <path
                  d="M78 136 C60 140 53 158 59 178 C64 190 68 198 76 199 L90 199 L88 154 Z"
                  fill="#fff7f2"
                  stroke="#694d58"
                  stroke-width="1.1"
                />
                <path
                  d="M126 136 C144 140 151 158 145 178 C140 190 136 198 128 199 L114 199 L116 154 Z"
                  fill="#f3e7eb"
                  stroke="#694d58"
                  stroke-width="1.1"
                />
                <!-- Crimson vest / bodice -->
                <path
                  d="M79 135 L125 135 L134 199 L70 199 Z"
                  fill="url(#fl-crimson)"
                  stroke="#4d0f1f"
                  stroke-width="1.2"
                  stroke-linejoin="round"
                />
                <!-- Crisp pleated white front shirt panel & collar -->
                <path
                  d="M90 134 L114 134 L109 174 L95 174 Z"
                  fill="#fffaf7"
                  stroke="#7b5862"
                  stroke-width="0.9"
                />
                <path
                  d="M84 132 L102 144 L120 132 L124 140 L102 152 L80 140 Z"
                  fill="#fffdf9"
                  stroke="#7b5862"
                  stroke-width="1"
                  stroke-linejoin="round"
                />
                <!-- Gold vest buttons & subtle waist sash -->
                <circle cx="94" cy="178" r="1.9" fill="#fae3a2" />
                <circle cx="110" cy="178" r="1.9" fill="#fae3a2" />
                <circle cx="93" cy="189" r="1.9" fill="#fae3a2" />
                <circle cx="111" cy="189" r="1.9" fill="#fae3a2" />
                <path
                  d="M78 164 Q102 170 126 164"
                  fill="none"
                  stroke="#fae3a2"
                  stroke-opacity="0.45"
                  stroke-width="1.2"
                />
                <!-- Golden ascot bow at throat -->
                <g transform="translate(102 145)">
                  <path d="M0 0 C-6 -5 -13 -3 -11 3 C-9 6 -3 4 0 1 Z" fill="#f7d36c" stroke="#7a4c14" stroke-width="0.8" />
                  <path d="M0 0 C6 -5 13 -3 11 3 C9 6 3 4 0 1 Z" fill="#f7d36c" stroke="#7a4c14" stroke-width="0.8" />
                  <path d="M-2 2 L-7 16 L-1 13 Z" fill="#e8b846" />
                  <path d="M2 2 L7 16 L1 13 Z" fill="#d9a12d" />
                  <circle cx="0" cy="1" r="2.8" fill="#ffe799" stroke="#7a4c14" stroke-width="0.8" />
                </g>
                <!-- Subtle crimson collar ruffle edge -->
                <path
                  d="M76 199 Q82 192 88 199 Q94 192 100 199 Q106 192 112 199 Q118 192 124 199"
                  fill="none"
                  stroke="#f5dca0"
                  stroke-opacity="0.55"
                  stroke-width="1"
                />
              </g>

              <!-- Porcelain neck & soft chin shadow -->
              <rect x="96" y="121" width="12" height="16" rx="4" fill="url(#fl-skin)" />
              <path d="M96 123 Q102 129 108 123 L108 128 Q102 132 96 128 Z" fill="#dfaba4" fill-opacity="0.55" />

              <!-- Delicate face -->
              <path
                d="M77 96 C76 76 88 68 102 68 C116 68 128 76 127 96 C127 113 116 124 102 125 C88 124 77 113 77 96 Z"
                fill="url(#fl-skin)"
                stroke="#855a56"
                stroke-opacity="0.5"
                stroke-width="1.15"
              />

              <!-- Bright sparkling crimson-ruby eyes -->
              <g>
                <!-- Left eye -->
                <g transform="translate(92 102)">
                  <ellipse cx="0" cy="0" rx="6.5" ry="7.4" fill="#fffafd" />
                  <ellipse cx="0" cy="0.6" rx="5.5" ry="6.2" fill="url(#fl-eye)" />
                  <ellipse cx="0" cy="0.4" rx="2.4" ry="3.2" fill="#3a0310" />
                  <path d="M-3.8 2.8 A4.8 3.6 0 0 0 3.8 2.8 A4 2.2 0 0 1 -3.8 2.8 Z" fill="#ff9bb0" fill-opacity="0.82" />
                  <circle cx="-2.1" cy="-2.5" r="1.9" fill="#ffffff" />
                  <circle cx="2.2" cy="2.6" r="0.95" fill="#ffe6ec" />
                  <path
                    d="M-7.2 -2.6 C-4 -8.2 4 -8.2 7 -2.6"
                    fill="none"
                    stroke="#360e19"
                    stroke-width="2"
                    stroke-linecap="round"
                  />
                </g>
                <!-- Right eye -->
                <g transform="translate(112 102)">
                  <ellipse cx="0" cy="0" rx="6.5" ry="7.4" fill="#fffafd" />
                  <ellipse cx="0" cy="0.6" rx="5.5" ry="6.2" fill="url(#fl-eye)" />
                  <ellipse cx="0" cy="0.4" rx="2.4" ry="3.2" fill="#3a0310" />
                  <path d="M-3.8 2.8 A4.8 3.6 0 0 0 3.8 2.8 A4 2.2 0 0 1 -3.8 2.8 Z" fill="#ff9bb0" fill-opacity="0.82" />
                  <circle cx="-2.1" cy="-2.5" r="1.9" fill="#ffffff" />
                  <circle cx="2.2" cy="2.6" r="0.95" fill="#ffe6ec" />
                  <path
                    d="M-7 -2.6 C-4 -8.2 4 -8.2 7.2 -2.6"
                    fill="none"
                    stroke="#360e19"
                    stroke-width="2"
                    stroke-linecap="round"
                  />
                </g>
              </g>

              <!-- Soft rose blush -->
              <ellipse cx="83" cy="110.5" rx="4.5" ry="2.2" fill="#f78aa2" fill-opacity="0.46" />
              <ellipse cx="121" cy="110.5" rx="4.5" ry="2.2" fill="#f78aa2" fill-opacity="0.46" />

              <!-- Playful mischievous smile with tiny cute vampire fang -->
              <path
                d="M97 115.5 Q102 121.2 107 115.2"
                fill="none"
                stroke="#852c40"
                stroke-width="1.4"
                stroke-linecap="round"
              />
              <path d="M104.2 116.5 L105.6 116.1 L105.2 118.4 Z" fill="#ffffff" />

              <!-- Layered golden bangs & side locks framing face -->
              <path
                d="M73 98 C72 78 82 62 102 62 C122 62 132 78 131 98 C129 109 127 118 122 124 C124 108 124 91 119 83 C116 88 112 91 107 88 C105 94 100 95 96 88 C91 91 86 90 84 83 C80 91 80 108 82 124 C77 118 75 109 73 98 Z"
                fill="url(#fl-hair)"
                stroke="#5e3a1c"
                stroke-width="1.15"
                stroke-linejoin="round"
              />
              <!-- Anime hair gloss arc -->
              <path
                d="M84 79 C95 72 110 72 120 79"
                fill="none"
                stroke="#fff8cf"
                stroke-opacity="0.72"
                stroke-width="2.4"
                stroke-linecap="round"
              />
              <!-- Side hair lock curls -->
              <path d="M77 104 C74 118 78 132 82 140" fill="none" stroke="#c48a28" stroke-width="1.1" stroke-linecap="round" />
              <path d="M127 104 C130 118 126 132 122 140" fill="none" stroke="#c48a28" stroke-width="1.1" stroke-linecap="round" />

              <!-- Signature ruffled white mob-cap hat with crimson ribbon bow -->
              <g>
                <!-- Ruffled scallop brim -->
                <path
                  d="M66 72 C64 60 76 47 102 44 C128 41 141 53 139 67 C134 64 128 67 123 64 C117 61 112 65 106 63 C99 61 93 65 87 64 C80 63 74 68 66 72 Z"
                  fill="url(#fl-cap)"
                  stroke="#7b657d"
                  stroke-width="1.15"
                  stroke-linejoin="round"
                />
                <!-- Mob-cap crown puff folds -->
                <path
                  d="M72 62 C78 44 96 36 113 38 C126 40 134 48 135 58 C122 50 92 52 72 62 Z"
                  fill="#fffdf9"
                  stroke="#7b657d"
                  stroke-opacity="0.55"
                  stroke-width="0.95"
                />
                <!-- Crimson hatband ribbon & bow -->
                <path
                  d="M71 65 Q103 55 135 61"
                  fill="none"
                  stroke="url(#fl-crimson)"
                  stroke-width="4.2"
                  stroke-linecap="round"
                />
                <g transform="translate(125 60) rotate(12)">
                  <path d="M0 0 C-7 -6 -14 -3 -11 4 C-8 7 -3 5 0 2 Z" fill="url(#fl-crimson)" stroke="#4d0f1f" stroke-width="0.85" />
                  <path d="M0 0 C7 -6 14 -3 11 4 C8 7 3 5 0 2 Z" fill="url(#fl-crimson)" stroke="#4d0f1f" stroke-width="0.85" />
                  <circle cx="0" cy="1.2" r="2.7" fill="#ff738e" stroke="#4d0f1f" stroke-width="0.8" />
                </g>
              </g>
            </g>

            <!-- Click refraction rainbow diamond shards -->
            <g v-if="isGlowing" :key="`shards-${glowCount}`" aria-hidden="true" filter="url(#fl-soft-glow)">
              <polygon class="animate-cat-heart" points="164,34 169,44 164,54 159,44" fill="#5ce1e6" />
              <polygon class="animate-cat-heart" style="animation-delay: 90ms" points="216,18 221,28 216,38 211,28" fill="#ff66c4" />
              <polygon class="animate-cat-heart" style="animation-delay: 160ms" points="268,36 273,46 268,56 263,46" fill="#ffde59" />
              <polygon class="animate-cat-heart" style="animation-delay: 220ms" points="246,24 250,32 246,40 242,32" fill="#8c52ff" />
              <polygon class="animate-cat-heart" style="animation-delay: 270ms" points="292,66 296,74 292,82 288,74" fill="#7ed957" />
            </g>
          </g>

          <!-- Antique champagne-gold framed border -->
          <rect
            x="6"
            y="6"
            width="328"
            height="193"
            rx="14"
            fill="none"
            stroke="url(#fl-gold-frame)"
            stroke-opacity="0.72"
            stroke-width="1.35"
          />
          <rect
            x="10.5"
            y="10.5"
            width="319"
            height="184"
            rx="10.5"
            fill="none"
            stroke="#f5dca0"
            stroke-opacity="0.22"
            stroke-width="0.7"
          />
        </svg>

        <div class="mt-2.5 flex items-center justify-center gap-2 text-xs text-muted">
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
