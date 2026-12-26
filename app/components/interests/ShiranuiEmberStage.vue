<script setup lang="ts">
const { messages } = useSiteLocale()

const emberCount = ref(0)
const isDancing = ref(false)
let danceTimer: ReturnType<typeof setTimeout> | null = null

const butterflies = [
  { id: 'main-l', x: 74, y: 62, scale: 0.96, rot: -16, bfDur: '3.9s', bfDelay: '0s', wingDur: '0.66s' },
  { id: 'main-r', x: 266, y: 54, scale: 0.92, rot: 18, bfDur: '4.3s', bfDelay: '-1.3s', wingDur: '0.72s' },
  { id: 'sub-l', x: 46, y: 128, scale: 0.64, rot: -10, bfDur: '4.8s', bfDelay: '-2.2s', wingDur: '0.82s' },
  { id: 'sub-r', x: 292, y: 132, scale: 0.62, rot: 14, bfDur: '4.5s', bfDelay: '-0.8s', wingDur: '0.78s' }
]

const embers = [
  { id: 1, cx: 88, cy: 146, r: 2.2, fill: '#fef08a', dur: '3.0s', delay: '0s' },
  { id: 2, cx: 124, cy: 156, r: 1.9, fill: '#f76d85', dur: '3.6s', delay: '-0.9s' },
  { id: 3, cx: 214, cy: 152, r: 2.1, fill: '#fb923c', dur: '3.2s', delay: '-1.7s' },
  { id: 4, cx: 252, cy: 142, r: 2.3, fill: '#fef08a', dur: '2.9s', delay: '-2.3s' },
  { id: 5, cx: 170, cy: 136, r: 1.7, fill: '#fde68a', dur: '3.8s', delay: '-1.2s' },
  { id: 6, cx: 60, cy: 112, r: 1.6, fill: '#fda0b0', dur: '4.1s', delay: '-2.8s' },
  { id: 7, cx: 278, cy: 108, r: 1.8, fill: '#fde68a', dur: '3.5s', delay: '-0.4s' }
]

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
        class="group relative w-full max-w-[420px] rounded-xl border border-muted bg-muted/45 px-3 pt-3.5 pb-3 transition-all duration-200 hover:border-error/45 focus:outline-none focus-visible:ring-2 focus-visible:ring-error cursor-pointer"
        :aria-label="`${messages.interests.shiranui.title} - ${messages.interests.shiranui.hint}`"
        @click="handleIgnite"
      >
        <div
          class="pointer-events-none absolute top-5 right-5 z-10 transition-opacity duration-200"
          :class="isDancing ? 'opacity-100' : 'opacity-0'"
          aria-live="polite"
        >
          <span
            class="inline-block rounded-full border border-error/45 bg-elevated/95 px-2.5 py-0.5 text-xs font-stage text-error shadow-sm"
          >
            {{ messages.interests.shiranui.dance }}
          </span>
        </div>

        <svg
          viewBox="0 0 340 205"
          class="mx-auto w-full max-w-[380px] h-auto overflow-visible select-none"
          role="img"
          :aria-label="messages.interests.shiranui.title"
        >
          <defs>
            <clipPath id="sh-stage-clip">
              <rect x="6" y="6" width="328" height="193" rx="14" />
            </clipPath>
            <linearGradient id="sh-sky" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stop-color="#0b1128" />
              <stop offset="48%" stop-color="#1e1535" />
              <stop offset="100%" stop-color="#42192f" />
            </linearGradient>
            <linearGradient id="sh-sea" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stop-color="#2c152d" />
              <stop offset="42%" stop-color="#131632" />
              <stop offset="100%" stop-color="#0b1024" />
            </linearGradient>
            <radialGradient id="sh-moon-aura" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stop-color="#fde68a" stop-opacity="0.44" />
              <stop offset="42%" stop-color="#e3566e" stop-opacity="0.24" />
              <stop offset="100%" stop-color="#1e1535" stop-opacity="0" />
            </radialGradient>
            <radialGradient id="sh-moon-disc" cx="46%" cy="34%" r="68%">
              <stop offset="0%" stop-color="#fffdf2" />
              <stop offset="52%" stop-color="#fde6ab" />
              <stop offset="86%" stop-color="#f29b8e" />
              <stop offset="100%" stop-color="#d2526a" />
            </radialGradient>
            <linearGradient id="sh-sleeve" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stop-color="#fff6f2" />
              <stop offset="38%" stop-color="#f798ab" />
              <stop offset="76%" stop-color="#c93654" />
              <stop offset="100%" stop-color="#6f172c" />
            </linearGradient>
            <linearGradient id="sh-kimono" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stop-color="#fffaf5" />
              <stop offset="55%" stop-color="#f4dce3" />
              <stop offset="100%" stop-color="#cf5e77" />
            </linearGradient>
            <linearGradient id="sh-fan-leaf" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stop-color="#fde68a" />
              <stop offset="28%" stop-color="#f76d85" />
              <stop offset="72%" stop-color="#b82544" />
              <stop offset="100%" stop-color="#611224" />
            </linearGradient>
            <linearGradient id="sh-bf-fore" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stop-color="#fff4b8" />
              <stop offset="42%" stop-color="#ff8c69" />
              <stop offset="78%" stop-color="#e33e62" />
              <stop offset="100%" stop-color="#8c1836" />
            </linearGradient>
            <linearGradient id="sh-bf-hind" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stop-color="#fde68a" />
              <stop offset="48%" stop-color="#f76d85" />
              <stop offset="100%" stop-color="#851c36" />
            </linearGradient>
            <radialGradient id="sh-bf-glow" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stop-color="#fde68a" stop-opacity="0.52" />
              <stop offset="55%" stop-color="#f76d85" stop-opacity="0.22" />
              <stop offset="100%" stop-color="#f76d85" stop-opacity="0" />
            </radialGradient>
            <linearGradient id="sh-hair" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stop-color="#352544" />
              <stop offset="52%" stop-color="#1b152a" />
              <stop offset="100%" stop-color="#110e1e" />
            </linearGradient>
            <linearGradient id="sh-gold" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stop-color="#fef0b4" />
              <stop offset="55%" stop-color="#dfb562" />
              <stop offset="100%" stop-color="#a8792d" />
            </linearGradient>
            <linearGradient id="sh-skin" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stop-color="#fff4ee" />
              <stop offset="100%" stop-color="#f0cbd0" />
            </linearGradient>
          </defs>

          <!-- Framed Sinking Island (離島) moonlit stage -->
          <g clip-path="url(#sh-stage-clip)">
            <!-- Sky & glowing crimson-gold full moon -->
            <rect x="6" y="6" width="328" height="148" fill="url(#sh-sky)" />
            <circle
              cx="170"
              cy="84"
              r="98"
              fill="url(#sh-moon-aura)"
              :fill-opacity="isDancing ? 1 : 0.78"
              class="transition-opacity duration-300"
            />
            <circle
              cx="170"
              cy="82"
              r="54"
              fill="url(#sh-moon-disc)"
              :fill-opacity="isDancing ? 0.96 : 0.86"
              stroke="#fae3a2"
              stroke-opacity="0.58"
              stroke-width="1"
              class="transition-opacity duration-300"
            />
            <!-- Subtle decorative halo ring around moon -->
            <circle
              cx="170"
              cy="82"
              r="64"
              fill="none"
              stroke="#fde68a"
              stroke-opacity="0.22"
              stroke-width="0.9"
              stroke-dasharray="2 6"
            />

            <!-- Stylized Japanese mist clouds (kasumi) drifting across moon -->
            <g class="animate-mist-drift" fill="#1e1535" fill-opacity="0.46">
              <path d="M52 106 L124 106 C132 106 134 99 126 98 L98 98 C94 92 84 92 80 98 L52 98 C45 98 45 106 52 106 Z" />
              <path d="M214 68 L286 68 C293 68 293 61 286 61 L258 61 C254 55 244 55 240 61 L214 61 C207 61 207 68 214 68 Z" />
            </g>
            <g class="animate-mist-drift" style="animation-delay: -3.6s" fill="#f798ab" fill-opacity="0.16">
              <path d="M188 118 L272 118 C279 118 279 112 272 112 L238 112 C233 107 224 107 220 112 L188 112 C182 112 182 118 188 118 Z" />
              <path d="M62 82 L114 82 C119 82 119 77 114 77 L62 77 C56 77 56 82 62 82 Z" />
            </g>

            <!-- Distant misty island cliffs framing the horizon -->
            <path d="M6 152 Q28 134 52 142 Q74 148 92 152 Z" fill="#120f24" fill-opacity="0.82" />
            <path d="M334 152 Q312 132 288 140 Q266 148 248 152 Z" fill="#120f24" fill-opacity="0.82" />

            <!-- Moonlit shimmering ocean -->
            <rect x="6" y="152" width="328" height="47" fill="url(#sh-sea)" />
            <line x1="6" y1="152" x2="334" y2="152" stroke="#f798ab" stroke-opacity="0.3" stroke-width="1" />

            <!-- Shimmering moonpath water reflections -->
            <g aria-hidden="true">
              <rect class="animate-water-shimmer" x="122" y="158" width="96" height="2.2" rx="1.1" fill="#fde68a" fill-opacity="0.62" />
              <rect class="animate-water-shimmer" style="animation-delay: -0.9s" x="136" y="165" width="68" height="2" rx="1" fill="#f798ab" fill-opacity="0.48" />
              <rect class="animate-water-shimmer" style="animation-delay: -1.7s" x="114" y="173" width="112" height="1.8" rx="0.9" fill="#fde68a" fill-opacity="0.36" />
              <rect class="animate-water-shimmer" style="animation-delay: -2.4s" x="144" y="182" width="52" height="1.6" rx="0.8" fill="#fb923c" fill-opacity="0.34" />
              <path d="M24 168 Q56 163 88 168 T148 168" fill="none" stroke="#9dc2fc" stroke-opacity="0.22" stroke-width="1" stroke-linecap="round" />
              <path d="M192 174 Q228 169 264 174 T320 174" fill="none" stroke="#9dc2fc" stroke-opacity="0.22" stroke-width="1" stroke-linecap="round" />
            </g>

            <!-- Ignite expanding moonlight ripple ring on click -->
            <circle
              v-if="isDancing"
              :key="`ripple-${emberCount}`"
              cx="170"
              cy="104"
              r="38"
              fill="none"
              stroke="#fde68a"
              stroke-opacity="0.72"
              stroke-width="2"
              class="animate-ripple-burst"
            />

            <!-- Shiranui Silhouette / Ceremonial Dancer Figure -->
            <g class="animate-shiranui-float">
              <!-- Back flowing raven-ink silk hair -->
              <path
                d="M148 80 C138 106 130 132 134 162 C148 172 192 172 206 162 C210 132 202 106 192 80 Z"
                fill="url(#sh-hair)"
                stroke="#f78ea4"
                stroke-opacity="0.28"
                stroke-width="0.9"
              />

              <!-- Flowing wide ceremonial sleeves (furisode) -->
              <path
                d="M150 116 C122 118 98 134 94 162 C110 170 128 174 146 164 L152 134 Z"
                fill="url(#sh-sleeve)"
                stroke="#dfb562"
                stroke-opacity="0.62"
                stroke-width="1.1"
                stroke-linejoin="round"
              />
              <path
                d="M190 116 C218 118 242 134 246 162 C230 170 212 174 194 164 L188 134 Z"
                fill="url(#sh-sleeve)"
                stroke="#dfb562"
                stroke-opacity="0.62"
                stroke-width="1.1"
                stroke-linejoin="round"
              />
              <!-- Delicate gold wave trim along sleeves -->
              <path d="M97 156 Q118 166 144 159" fill="none" stroke="#fde68a" stroke-opacity="0.7" stroke-width="1.1" stroke-dasharray="3 2" />
              <path d="M243 156 Q222 166 196 159" fill="none" stroke="#fde68a" stroke-opacity="0.7" stroke-width="1.1" stroke-dasharray="3 2" />

              <!-- Left crimson-gold folding fan (舞扇) -->
              <g transform="translate(0 0)">
                <g class="animate-fan-sway" style="transform-origin: 124px 140px; transform-box: view-box;">
                  <path
                    d="M124 140 L73.7 115.5 A56 56 0 0 1 124 84 Z"
                    fill="url(#sh-fan-leaf)"
                    stroke="url(#sh-gold)"
                    stroke-width="1.4"
                    stroke-linejoin="round"
                  />
                  <path d="M86.2 121.6 A42 42 0 0 1 124 98" fill="none" stroke="#fde68a" stroke-opacity="0.68" stroke-width="1" stroke-dasharray="3 3" />
                  <g stroke="#fde68a" stroke-opacity="0.56" stroke-width="0.9">
                    <line x1="124" y1="140" x2="82.4" y2="102.5" />
                    <line x1="124" y1="140" x2="94.3" y2="92.5" />
                    <line x1="124" y1="140" x2="108.6" y2="86.2" />
                  </g>
                  <!-- Tassel & gold pivot rivet -->
                  <line x1="124" y1="141" x2="122" y2="155" stroke="#d94c63" stroke-width="1.5" stroke-linecap="round" />
                  <circle cx="122" cy="156" r="2.2" fill="url(#sh-gold)" />
                  <circle cx="124" cy="140" r="3" fill="#fef08a" stroke="#611224" stroke-width="1" />
                </g>
              </g>

              <!-- Right crimson-gold folding fan (舞扇) -->
              <g transform="translate(0 0)">
                <g class="animate-fan-sway-alt" style="transform-origin: 216px 140px; transform-box: view-box;">
                  <path
                    d="M216 140 L216 84 A56 56 0 0 1 266.3 115.5 Z"
                    fill="url(#sh-fan-leaf)"
                    stroke="url(#sh-gold)"
                    stroke-width="1.4"
                    stroke-linejoin="round"
                  />
                  <path d="M216 98 A42 42 0 0 1 253.8 121.6" fill="none" stroke="#fde68a" stroke-opacity="0.68" stroke-width="1" stroke-dasharray="3 3" />
                  <g stroke="#fde68a" stroke-opacity="0.56" stroke-width="0.9">
                    <line x1="216" y1="140" x2="231.4" y2="86.2" />
                    <line x1="216" y1="140" x2="245.7" y2="92.5" />
                    <line x1="216" y1="140" x2="257.6" y2="102.5" />
                  </g>
                  <line x1="216" y1="141" x2="218" y2="155" stroke="#d94c63" stroke-width="1.5" stroke-linecap="round" />
                  <circle cx="218" cy="156" r="2.2" fill="url(#sh-gold)" />
                  <circle cx="216" cy="140" r="3" fill="#fef08a" stroke="#611224" stroke-width="1" />
                </g>
              </g>

              <!-- Kimono bodice, crossed collar & ornate obi sash -->
              <path
                d="M153 114 L187 114 L196 176 C182 182 158 182 144 176 Z"
                fill="url(#sh-kimono)"
                stroke="#852238"
                stroke-width="1"
              />
              <!-- Layered crimson & white collar (han-eri) -->
              <path d="M158 112 L170 128 L182 112 L185 117 L170 135 L155 117 Z" fill="#fffaf5" stroke="#c43d59" stroke-width="1.2" stroke-linejoin="round" />
              <!-- Ornate gold-crimson obi sash -->
              <rect x="148" y="138" width="44" height="19" rx="3" fill="#9c1f3c" stroke="url(#sh-gold)" stroke-width="1.15" />
              <line x1="148" y1="147.5" x2="192" y2="147.5" stroke="#fde68a" stroke-width="1.4" />
              <circle cx="170" cy="147.5" r="3.4" fill="url(#sh-gold)" stroke="#611224" stroke-width="0.8" />
              <path d="M168 151 L163 166 M172 151 L177 166" stroke="#fde68a" stroke-width="1.3" stroke-linecap="round" />

              <!-- Porcelain neck & serene face -->
              <rect x="165" y="102" width="10" height="14" rx="3" fill="url(#sh-skin)" />
              <path d="M165 104 Q170 109 175 104 L175 108 Q170 112 165 108 Z" fill="#dc9fa8" fill-opacity="0.55" />

              <path
                d="M154 84 C154 70 161 63 170 63 C179 63 186 70 186 84 C186 96 178 104 170 105 C162 104 154 96 154 84 Z"
                fill="url(#sh-skin)"
                stroke="#7d535c"
                stroke-opacity="0.48"
                stroke-width="1"
              />

              <!-- Luminous crimson-amber eyes & delicate vermilion accents -->
              <g>
                <g transform="translate(163.5 87)">
                  <ellipse cx="0" cy="0" rx="3.8" ry="4.4" fill="#fffaf8" />
                  <ellipse cx="0" cy="0.4" rx="3" ry="3.4" fill="#c92c4e" />
                  <circle cx="0" cy="0.4" r="1.4" fill="#3a0a18" />
                  <circle cx="-1" cy="-1.2" r="1.1" fill="#fff8dc" />
                  <path d="M-4.6 -1.5 Q0 -4.8 4.2 -1.2" fill="none" stroke="#241322" stroke-width="1.5" stroke-linecap="round" />
                  <path d="M-4.8 -1 L-6.2 -2.2" stroke="#d94c63" stroke-width="1" stroke-linecap="round" />
                </g>
                <g transform="translate(176.5 87)">
                  <ellipse cx="0" cy="0" rx="3.8" ry="4.4" fill="#fffaf8" />
                  <ellipse cx="0" cy="0.4" rx="3" ry="3.4" fill="#c92c4e" />
                  <circle cx="0" cy="0.4" r="1.4" fill="#3a0a18" />
                  <circle cx="-1" cy="-1.2" r="1.1" fill="#fff8dc" />
                  <path d="M-4.2 -1.2 Q0 -4.8 4.6 -1.5" fill="none" stroke="#241322" stroke-width="1.5" stroke-linecap="round" />
                  <path d="M4.8 -1 L6.2 -2.2" stroke="#d94c63" stroke-width="1" stroke-linecap="round" />
                </g>
              </g>
              <!-- Gentle serene lips & soft blush -->
              <ellipse cx="158.5" cy="92.5" rx="3" ry="1.5" fill="#f48ca3" fill-opacity="0.38" />
              <ellipse cx="181.5" cy="92.5" rx="3" ry="1.5" fill="#f48ca3" fill-opacity="0.38" />
              <path d="M167.2 97 Q170 99 172.8 97" fill="none" stroke="#c94c63" stroke-width="1.35" stroke-linecap="round" />

              <!-- Layered raven hair bangs & side drifting strands -->
              <path
                d="M150 86 C149 69 158 58 170 58 C182 58 191 69 190 86 C191 98 189 109 183 116 C185 102 184 85 180 76 C178 80 174 82 170 79 C166 82 162 80 160 76 C156 85 155 102 157 116 C151 109 149 98 150 86 Z"
                fill="url(#sh-hair)"
                stroke="#f78ea4"
                stroke-opacity="0.32"
                stroke-width="0.9"
                stroke-linejoin="round"
              />
              <!-- Moonlight rim highlight on crown -->
              <path d="M158 67 Q170 61 182 67" fill="none" stroke="#fda0b0" stroke-opacity="0.58" stroke-width="1.8" stroke-linecap="round" />

              <!-- Ornate Ceremonial Gold Headdress (かんざし / crown) -->
              <g>
                <!-- Golden crescent comb crown -->
                <path
                  d="M152 63 C158 52 166 47 170 43 C174 47 182 52 188 63 C181 58 176 56 170 55 C164 56 159 58 152 63 Z"
                  fill="url(#sh-gold)"
                  stroke="#734818"
                  stroke-width="0.85"
                  stroke-linejoin="round"
                />
                <!-- Central glowing crimson camellia crest -->
                <circle cx="170" cy="54" r="4.8" fill="#d9385a" stroke="url(#sh-gold)" stroke-width="1.1" />
                <circle cx="170" cy="54" r="2" fill="#fef08a" />
                <!-- Twin ceremonial hanging golden-crimson tassels -->
                <line x1="152" y1="65" x2="147" y2="96" stroke="url(#sh-gold)" stroke-width="1" stroke-linecap="round" />
                <circle cx="147" cy="96" r="2" fill="#f76d85" />
                <circle cx="149" cy="84" r="1.4" fill="#fef08a" />
                <line x1="188" y1="65" x2="193" y2="96" stroke="url(#sh-gold)" stroke-width="1" stroke-linecap="round" />
                <circle cx="193" cy="96" r="2" fill="#f76d85" />
                <circle cx="191" cy="84" r="1.4" fill="#fef08a" />
                <!-- Gold wing-pin spikes -->
                <line x1="158" y1="56" x2="144" y2="44" stroke="url(#sh-gold)" stroke-width="1.5" stroke-linecap="round" />
                <line x1="182" y1="56" x2="196" y2="44" stroke="url(#sh-gold)" stroke-width="1.5" stroke-linecap="round" />
              </g>
            </g>

            <!-- Curved dotted golden ember flight trails behind hero butterflies -->
            <g fill="none" stroke="#fde68a" stroke-opacity="0.34" stroke-width="1.1" stroke-dasharray="2 5" stroke-linecap="round" aria-hidden="true">
              <path d="M22 86 C38 82 54 74 68 66" />
              <path d="M318 82 C302 76 286 68 272 58" />
            </g>

            <!-- 4 Exquisitely Detailed Glowing Fire Butterflies -->
            <g
              v-for="bf in butterflies"
              :key="bf.id"
              class="animate-butterfly-float"
              :style="{ '--bf-dur': bf.bfDur, animationDelay: bf.bfDelay }"
            >
              <g :transform="`translate(${bf.x} ${bf.y}) scale(${bf.scale}) rotate(${bf.rot})`">
                <circle cx="0" cy="4" r="26" fill="url(#sh-bf-glow)" :fill-opacity="isDancing ? 1 : 0.72" class="transition-opacity duration-200" />
                <g class="animate-wing-flutter" :style="{ '--wing-dur': bf.wingDur }">
                  <!-- Left forewing -->
                  <path
                    d="M-1 2 C-12 -18 -34 -18 -30 -1 C-28 9 -12 10 -1 5 Z"
                    fill="url(#sh-bf-fore)"
                    stroke="#fef08a"
                    stroke-opacity="0.82"
                    stroke-width="0.9"
                  />
                  <!-- Left swallowtail hindwing -->
                  <path
                    d="M-1 5 C-14 8 -26 20 -17 25 C-12 28 -11 21 -8 24 C-4 20 -2 12 -1 8 Z"
                    fill="url(#sh-bf-hind)"
                    stroke="#fde68a"
                    stroke-opacity="0.65"
                    stroke-width="0.8"
                  />
                  <!-- Right forewing -->
                  <path
                    d="M1 2 C12 -18 34 -18 30 -1 C28 9 12 10 1 5 Z"
                    fill="url(#sh-bf-fore)"
                    stroke="#fef08a"
                    stroke-opacity="0.82"
                    stroke-width="0.9"
                  />
                  <!-- Right swallowtail hindwing -->
                  <path
                    d="M1 5 C14 8 26 20 17 25 C12 28 11 21 8 24 C4 20 2 12 1 8 Z"
                    fill="url(#sh-bf-hind)"
                    stroke="#fde68a"
                    stroke-opacity="0.65"
                    stroke-width="0.8"
                  />
                  <!-- Delicate glowing wing vein tracery -->
                  <g fill="none" stroke="#fff7c7" stroke-opacity="0.62" stroke-width="0.65" stroke-linecap="round">
                    <path d="M-2 3 C-10 -4 -18 -9 -25 -6" />
                    <path d="M-2 4 C-10 1 -18 2 -24 5" />
                    <path d="M2 3 C10 -4 18 -9 25 -6" />
                    <path d="M2 4 C10 1 18 2 24 5" />
                    <path d="M-2 7 C-7 11 -12 15 -14 20" />
                    <path d="M2 7 C7 11 12 15 14 20" />
                  </g>
                  <!-- Luminous wing border rim dots -->
                  <circle cx="-24" cy="-9" r="1.2" fill="#fffbe0" />
                  <circle cx="-26" cy="0" r="1" fill="#fde68a" />
                  <circle cx="24" cy="-9" r="1.2" fill="#fffbe0" />
                  <circle cx="26" cy="0" r="1" fill="#fde68a" />
                  <!-- Slender body & graceful curved antennae -->
                  <ellipse cx="0" cy="4" rx="1.8" ry="8.5" fill="#fff4b8" />
                  <path d="M-1 -4 Q-5 -11 -9 -12 M1 -4 Q5 -11 9 -12" fill="none" stroke="#fde68a" stroke-width="0.85" stroke-linecap="round" />
                </g>
              </g>
            </g>

            <!-- Rising ambient golden & crimson embers -->
            <g aria-hidden="true">
              <circle
                v-for="e in embers"
                :key="`ember-${e.id}`"
                class="animate-ember-rise"
                :style="{ '--ember-dur': e.dur, animationDelay: e.delay }"
                :cx="e.cx"
                :cy="e.cy"
                :r="e.r"
                :fill="e.fill"
              />
            </g>

            <!-- Click dance spark burst -->
            <g v-if="isDancing" :key="`burst-${emberCount}`" aria-hidden="true">
              <path
                class="animate-cat-heart"
                d="M112 34 L114.5 40 L120.5 42.5 L114.5 45 L112 51 L109.5 45 L103.5 42.5 L109.5 40 Z"
                fill="#fde68a"
              />
              <path
                class="animate-cat-heart"
                style="animation-delay: 120ms"
                d="M228 32 L230.5 38 L236.5 40.5 L230.5 43 L228 49 L225.5 43 L219.5 40.5 L225.5 38 Z"
                fill="#f76d85"
              />
              <path
                class="animate-cat-heart"
                style="animation-delay: 220ms"
                d="M170 16 L172 21.5 L177.5 23.5 L172 25.5 L170 31 L168 25.5 L162.5 23.5 L168 21.5 Z"
                fill="#fb923c"
              />
              <circle class="animate-cat-heart" style="animation-delay: 180ms" cx="142" cy="28" r="2.2" fill="#fef08a" />
              <circle class="animate-cat-heart" style="animation-delay: 260ms" cx="198" cy="28" r="2" fill="#fda0b0" />
            </g>
          </g>

          <!-- Antique gold framed border -->
          <rect
            x="6"
            y="6"
            width="328"
            height="193"
            rx="14"
            fill="none"
            stroke="url(#sh-gold)"
            stroke-opacity="0.7"
            stroke-width="1.35"
          />
          <rect
            x="10.5"
            y="10.5"
            width="319"
            height="184"
            rx="10.5"
            fill="none"
            stroke="#fde68a"
            stroke-opacity="0.22"
            stroke-width="0.7"
          />
        </svg>

        <div class="mt-2.5 flex items-center justify-center gap-2 text-xs text-muted">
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
