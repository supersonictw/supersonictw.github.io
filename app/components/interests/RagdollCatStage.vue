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
  }, 1250)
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
        class="group relative w-full max-w-[280px] rounded-xl border border-muted bg-muted/45 px-3 pt-4 pb-3 transition-all duration-200 hover:border-primary/45 focus:outline-none focus-visible:ring-2 focus-visible:ring-primary cursor-pointer"
        :aria-label="`${messages.interests.ragdoll.title} - ${messages.interests.ragdoll.hint}`"
        @click="handlePet"
      >
        <div
          class="pointer-events-none absolute top-2.5 right-3 z-10 transition-opacity duration-200"
          :class="isPetting ? 'opacity-100' : 'opacity-0'"
          aria-live="polite"
        >
          <span
            class="inline-block rounded-full border border-primary/35 bg-elevated/95 px-2.5 py-0.5 text-xs font-stage text-primary shadow-sm"
          >
            {{ messages.interests.ragdoll.purr }}
          </span>
        </div>

        <svg
          viewBox="0 0 240 200"
          class="mx-auto w-full max-w-[240px] h-auto overflow-visible select-none"
          role="img"
          :aria-label="messages.interests.ragdoll.title"
        >
          <defs>
            <radialGradient id="rc-stage-aura" cx="50%" cy="48%" r="52%">
              <stop offset="0%" stop-color="#a5c4ff" stop-opacity="0.34" />
              <stop offset="52%" stop-color="#be8af1" stop-opacity="0.18" />
              <stop offset="100%" stop-color="#7da5f8" stop-opacity="0" />
            </radialGradient>
            <linearGradient id="rc-cushion-top" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stop-color="#7d9be8" />
              <stop offset="48%" stop-color="#7e66c8" />
              <stop offset="100%" stop-color="#565ba3" />
            </linearGradient>
            <linearGradient id="rc-cushion-side" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stop-color="#5b5498" />
              <stop offset="100%" stop-color="#3a3769" />
            </linearGradient>
            <linearGradient id="rc-gold" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stop-color="#fae3a2" />
              <stop offset="100%" stop-color="#c99c4a" />
            </linearGradient>
            <radialGradient id="rc-fur-body" cx="50%" cy="35%" r="65%">
              <stop offset="0%" stop-color="#fffdf9" />
              <stop offset="68%" stop-color="#f6eee4" />
              <stop offset="100%" stop-color="#e3d5c8" />
            </radialGradient>
            <radialGradient id="rc-fur-head" cx="50%" cy="38%" r="62%">
              <stop offset="0%" stop-color="#fffefb" />
              <stop offset="72%" stop-color="#f8f1e8" />
              <stop offset="100%" stop-color="#e8dad0" />
            </radialGradient>
            <linearGradient id="rc-seal-point" x1="15%" y1="0%" x2="85%" y2="100%">
              <stop offset="0%" stop-color="#5c4d55" />
              <stop offset="55%" stop-color="#7d6b73" />
              <stop offset="100%" stop-color="#9e8c92" />
            </linearGradient>
            <linearGradient id="rc-tail-grad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stop-color="#9d8b92" />
              <stop offset="45%" stop-color="#73626a" />
              <stop offset="100%" stop-color="#51434a" />
            </linearGradient>
            <linearGradient id="rc-ear-inner" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stop-color="#f4c7d1" />
              <stop offset="100%" stop-color="#dba0af" />
            </linearGradient>
            <radialGradient id="rc-eye-iris" cx="50%" cy="40%" r="58%">
              <stop offset="0%" stop-color="#223b84" />
              <stop offset="48%" stop-color="#3f73e0" />
              <stop offset="82%" stop-color="#7bb6ff" />
              <stop offset="100%" stop-color="#b9ddff" />
            </radialGradient>
            <linearGradient id="rc-mask-l" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stop-color="#5b4c53" stop-opacity="0.86" />
              <stop offset="70%" stop-color="#87757d" stop-opacity="0.62" />
              <stop offset="100%" stop-color="#b3a1a8" stop-opacity="0.18" />
            </linearGradient>
            <linearGradient id="rc-mask-r" x1="100%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stop-color="#5b4c53" stop-opacity="0.86" />
              <stop offset="70%" stop-color="#87757d" stop-opacity="0.62" />
              <stop offset="100%" stop-color="#b3a1a8" stop-opacity="0.18" />
            </linearGradient>
            <linearGradient id="rc-ribbon" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stop-color="#9cb9fa" />
              <stop offset="55%" stop-color="#6b8be3" />
              <stop offset="100%" stop-color="#4e64b8" />
            </linearGradient>
          </defs>

          <!-- Atmospheric moonlit stage backdrop -->
          <circle
            cx="120"
            cy="98"
            r="84"
            fill="url(#rc-stage-aura)"
            :fill-opacity="isPetting ? 1 : 0.78"
            class="transition-opacity duration-300"
          />
          <circle
            cx="120"
            cy="98"
            r="72"
            fill="none"
            stroke="#9dc2fc"
            stroke-opacity="0.28"
            stroke-width="0.9"
            stroke-dasharray="2.5 5.5"
          />

          <!-- Ambient tiny starlight accents -->
          <g aria-hidden="true">
            <path
              class="animate-twinkle-soft"
              style="--tw-dur: 2.9s"
              d="M44 48 L45.8 52.8 L50.5 54.5 L45.8 56.2 L44 61 L42.2 56.2 L37.5 54.5 L42.2 52.8 Z"
              fill="#fae3a2"
            />
            <path
              class="animate-twinkle-soft"
              style="--tw-dur: 3.4s; animation-delay: -1.2s"
              d="M196 42 L197.5 46 L201.5 47.5 L197.5 49 L196 53 L194.5 49 L190.5 47.5 L194.5 46 Z"
              fill="#9dc2fc"
            />
            <circle class="animate-twinkle-soft" style="--tw-dur: 2.4s; animation-delay: -0.6s" cx="56" cy="112" r="1.8" fill="#d5b2fa" />
            <circle class="animate-twinkle-soft" style="--tw-dur: 3.1s; animation-delay: -1.8s" cx="204" cy="108" r="1.6" fill="#fae3a2" />
            <path
              d="M36 74 A7 7 0 1 0 43 85 A5.4 5.4 0 1 1 36 74 Z"
              fill="#fae3a2"
              fill-opacity="0.65"
            />
          </g>

          <!-- Cushion drop shadow -->
          <ellipse cx="120" cy="184" rx="82" ry="9" fill="#322c54" fill-opacity="0.22" />

          <!-- Dreamy moonlit velvet cushion -->
          <g>
            <!-- Tassels -->
            <g>
              <line x1="35" y1="162" x2="29" y2="173" stroke="url(#rc-gold)" stroke-width="1.8" stroke-linecap="round" />
              <circle cx="35" cy="162" r="2.6" fill="url(#rc-gold)" />
              <path d="M26 172 L32 172 L34 181 L24 181 Z" fill="url(#rc-gold)" />
              <line x1="27" y1="174" x2="26.5" y2="180" stroke="#9e7428" stroke-width="0.7" stroke-opacity="0.6" />
              <line x1="30.5" y1="174" x2="31.5" y2="180" stroke="#9e7428" stroke-width="0.7" stroke-opacity="0.6" />
            </g>
            <g>
              <line x1="205" y1="162" x2="211" y2="173" stroke="url(#rc-gold)" stroke-width="1.8" stroke-linecap="round" />
              <circle cx="205" cy="162" r="2.6" fill="url(#rc-gold)" />
              <path d="M208 172 L214 172 L216 181 L206 181 Z" fill="url(#rc-gold)" />
              <line x1="209.5" y1="174" x2="208.5" y2="180" stroke="#9e7428" stroke-width="0.7" stroke-opacity="0.6" />
              <line x1="213" y1="174" x2="213.5" y2="180" stroke="#9e7428" stroke-width="0.7" stroke-opacity="0.6" />
            </g>

            <!-- Velvet cushion underside -->
            <path
              d="M34 159 C34 176 70 185 120 185 C170 185 206 176 206 159 L204 152 L36 152 Z"
              fill="url(#rc-cushion-side)"
              stroke="#322c54"
              stroke-opacity="0.45"
              stroke-width="1.1"
            />
            <!-- Velvet cushion top -->
            <ellipse
              cx="120"
              cy="155"
              rx="86"
              ry="20"
              fill="url(#rc-cushion-top)"
              stroke="url(#rc-gold)"
              stroke-width="1.3"
            />
            <!-- Velvet top specular sheen -->
            <ellipse cx="120" cy="148" rx="60" ry="9" fill="#d5dcff" fill-opacity="0.18" />
            <!-- Subtle stitched piping & crescent embroidery -->
            <path
              d="M44 160 C62 171 89 175 120 175 C151 175 178 171 196 160"
              fill="none"
              stroke="#fae3a2"
              stroke-opacity="0.55"
              stroke-width="0.9"
              stroke-dasharray="3 3"
            />
            <g transform="translate(120 174)">
              <path
                d="M-3 -3.5 A4.2 4.2 0 1 0 3.5 1.8 A3.3 3.3 0 1 1 -3 -3.5 Z"
                fill="#fae3a2"
                fill-opacity="0.88"
              />
            </g>
            <!-- Soft indentation shadow under cat -->
            <ellipse cx="120" cy="154" rx="58" ry="11" fill="#2c244f" fill-opacity="0.34" />
          </g>

          <!-- Big plumy swaying Ragdoll tail -->
          <g transform="translate(0 0)">
            <g class="animate-cat-tail" style="transform-origin: 158px 144px; transform-box: view-box;">
              <path
                d="M156 146 C174 148 194 144 205 131 C215 119 216 100 211 86 C209 80 202 76 196 76 C191 71 182 74 179 81 C174 86 177 95 182 100 C180 107 183 114 177 121 C171 128 162 132 152 134 Z"
                fill="url(#rc-tail-grad)"
                stroke="#4d3d45"
                stroke-opacity="0.65"
                stroke-width="1.2"
                stroke-linejoin="round"
              />
              <!-- Fluffy inner cream plume highlight -->
              <path
                d="M203 91 C207 104 204 120 193 130 C186 136 176 139 167 140"
                fill="none"
                stroke="#e8dcd2"
                stroke-opacity="0.46"
                stroke-width="5.2"
                stroke-linecap="round"
              />
              <path
                d="M196 86 C200 94 198 103 193 108"
                fill="none"
                stroke="#f8f0e7"
                stroke-opacity="0.35"
                stroke-width="2.4"
                stroke-linecap="round"
              />
            </g>
          </g>

          <!-- Main Ragdoll cat body & head -->
          <g
            class="animate-cat-breathe"
            style="transform-origin: 120px 148px; transform-box: view-box;"
          >
            <g :class="isPetting ? 'animate-cat-wiggle' : ''" style="transform-origin: 120px 124px; transform-box: view-box;">
              <!-- Fluffy seated haunches / body -->
              <path
                d="M72 146 C64 134 72 114 86 106 C96 100 144 100 154 106 C168 114 176 134 168 146 C164 155 152 158 120 158 C88 158 76 155 72 146 Z"
                fill="url(#rc-fur-body)"
                stroke="#6c5a62"
                stroke-opacity="0.52"
                stroke-width="1.25"
                stroke-linejoin="round"
              />
              <!-- Subtle side fluff tufts -->
              <path d="M74 130 C67 132 67 140 73 144" fill="url(#rc-fur-body)" stroke="#6c5a62" stroke-opacity="0.42" stroke-width="1" stroke-linecap="round" />
              <path d="M166 130 C173 132 173 140 167 144" fill="url(#rc-fur-body)" stroke="#6c5a62" stroke-opacity="0.42" stroke-width="1" stroke-linecap="round" />
              <!-- Soft lilac-taupe seated shadow under ruff -->
              <ellipse cx="120" cy="126" rx="38" ry="18" fill="#8f7e89" fill-opacity="0.14" />

              <!-- Plush cream-ivory chest ruff -->
              <path
                d="M84 108 C80 120 84 131 94 135 C95 142 103 147 110 143 C114 150 126 150 130 143 C137 147 145 142 146 135 C156 131 160 120 156 108 Z"
                fill="#fffdf9"
                stroke="#85737b"
                stroke-opacity="0.34"
                stroke-width="1.05"
                stroke-linejoin="round"
              />
              <path
                d="M99 124 Q105 135 113 130 M141 124 Q135 135 127 130"
                fill="none"
                stroke="#c7b8c0"
                stroke-opacity="0.48"
                stroke-width="1.1"
                stroke-linecap="round"
              />

              <!-- Satin moon collar ribbon & tiny gold bell -->
              <g transform="translate(120 118)">
                <path
                  d="M-24 -3 Q0 5 24 -3"
                  fill="none"
                  stroke="url(#rc-ribbon)"
                  stroke-width="4.2"
                  stroke-linecap="round"
                />
                <!-- Small ribbon bow -->
                <path d="M0 1 C-6 -4 -12 -3 -11 2 C-10 6 -4 5 0 2 Z" fill="url(#rc-ribbon)" stroke="#3e519e" stroke-width="0.7" />
                <path d="M0 1 C6 -4 12 -3 11 2 C10 6 4 5 0 2 Z" fill="url(#rc-ribbon)" stroke="#3e519e" stroke-width="0.7" />
                <path d="M-2 3 L-6 11 L-1 9 Z" fill="#5c79d6" />
                <path d="M2 3 L6 11 L1 9 Z" fill="#5c79d6" />
                <circle cx="0" cy="4.2" r="4.2" fill="url(#rc-gold)" stroke="#9e7428" stroke-width="0.8" />
                <path d="M-1.8 5.2 L1.8 5.2" stroke="#6e4f16" stroke-width="0.9" stroke-linecap="round" />
                <circle cx="0" cy="5.2" r="0.9" fill="#6e4f16" />
                <circle cx="-1.3" cy="2.6" r="1.1" fill="#fff8dc" fill-opacity="0.85" />
              </g>

              <!-- Velvety paws with bicolor white mittens tucked on cushion -->
              <g>
                <ellipse cx="94" cy="154" rx="15" ry="9.5" fill="url(#rc-seal-point)" stroke="#4f4047" stroke-opacity="0.55" stroke-width="1.1" />
                <path
                  d="M80 155 C81 162 88 164 96 163 C103 163 107 159 107 155 C101 153 86 153 80 155 Z"
                  fill="#fffdf9"
                  stroke="#7f6d75"
                  stroke-opacity="0.38"
                  stroke-width="0.9"
                />
                <path d="M89 156 L89 162 M95 156 L95 162.5 M101 156 L100.5 161.5" stroke="#a6959c" stroke-opacity="0.5" stroke-width="0.95" stroke-linecap="round" />
              </g>
              <g>
                <ellipse cx="146" cy="154" rx="15" ry="9.5" fill="url(#rc-seal-point)" stroke="#4f4047" stroke-opacity="0.55" stroke-width="1.1" />
                <path
                  d="M160 155 C159 162 152 164 144 163 C137 163 133 159 133 155 C139 153 154 153 160 155 Z"
                  fill="#fffdf9"
                  stroke="#7f6d75"
                  stroke-opacity="0.38"
                  stroke-width="0.9"
                />
                <path d="M151 156 L151 162 M145 156 L145 162.5 M139 156 L139.5 161.5" stroke="#a6959c" stroke-opacity="0.5" stroke-width="0.95" stroke-linecap="round" />
              </g>

              <!-- Head Assembly -->
              <g>
                <!-- Left tufted ear -->
                <g>
                  <path
                    d="M78 64 C70 46 65 30 68 25 C73 22 89 35 103 48 Z"
                    fill="url(#rc-seal-point)"
                    stroke="#4f4047"
                    stroke-opacity="0.62"
                    stroke-width="1.2"
                    stroke-linejoin="round"
                  />
                  <path
                    d="M80 60 C74 47 71 36 73 32 C78 30 89 40 97 49 Z"
                    fill="url(#rc-ear-inner)"
                  />
                  <!-- Cream inner ear furnishings -->
                  <path
                    d="M79 58 C84 52 90 50 94 52 C88 53 84 56 82 61 Z"
                    fill="#fffdf9"
                    fill-opacity="0.92"
                  />
                  <path
                    d="M84 52 C89 47 93 45 96 46"
                    fill="none"
                    stroke="#fffdf9"
                    stroke-width="2"
                    stroke-linecap="round"
                    stroke-opacity="0.88"
                  />
                </g>

                <!-- Right tufted ear with twitch animation -->
                <g class="animate-cat-ear" style="transform-origin: 150px 54px; transform-box: view-box;">
                  <path
                    d="M137 48 C151 35 167 22 172 25 C175 30 170 46 162 64 Z"
                    fill="url(#rc-seal-point)"
                    stroke="#4f4047"
                    stroke-opacity="0.62"
                    stroke-width="1.2"
                    stroke-linejoin="round"
                  />
                  <path
                    d="M143 49 C151 40 162 30 167 32 C169 36 166 47 160 60 Z"
                    fill="url(#rc-ear-inner)"
                  />
                  <path
                    d="M161 58 C156 52 150 50 146 52 C152 53 156 56 158 61 Z"
                    fill="#fffdf9"
                    fill-opacity="0.92"
                  />
                  <path
                    d="M156 52 C151 47 147 45 144 46"
                    fill="none"
                    stroke="#fffdf9"
                    stroke-width="2"
                    stroke-linecap="round"
                    stroke-opacity="0.88"
                  />
                </g>

                <!-- Fluffy rounded head base with puffy cheek ruffs -->
                <path
                  d="M72 80 C70 57 90 42 120 42 C150 42 170 57 168 80 C175 86 174 98 164 103 C166 108 159 113 152 111 C143 118 132 120 120 120 C108 120 97 118 88 111 C81 113 74 108 76 103 C66 98 65 86 72 80 Z"
                  fill="url(#rc-fur-head)"
                  stroke="#6c5a62"
                  stroke-opacity="0.56"
                  stroke-width="1.25"
                  stroke-linejoin="round"
                />

                <!-- Seal bicolor mask patches (framing sapphire eyes) -->
                <path
                  d="M74 79 C74 58 92 45 117 44 C112 57 107 75 94 94 C83 94 74 88 74 79 Z"
                  fill="url(#rc-mask-l)"
                />
                <path
                  d="M166 79 C166 58 148 45 123 44 C128 57 133 75 146 94 C157 94 166 88 166 79 Z"
                  fill="url(#rc-mask-r)"
                />

                <!-- Iconic crisp inverted-V cream-ivory blaze -->
                <path
                  d="M120 44 C114 58 103 78 96 96 C103 108 111 116 120 117 C129 116 137 108 144 96 C137 78 126 58 120 44 Z"
                  fill="#fffdf9"
                />
                <!-- Subtle crown hair tuft -->
                <path
                  d="M115 44 C118 39 121 38 124 41 C126 39 128 40 128 43"
                  fill="#fffdf9"
                  stroke="#6c5a62"
                  stroke-opacity="0.46"
                  stroke-width="1"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                />

                <!-- Expressive multi-layered sapphire-blue eyes -->
                <g v-if="!isPetting" class="animate-cat-blink">
                  <!-- Left Eye -->
                  <g transform="translate(99 82)">
                    <ellipse cx="0" cy="0" rx="10.6" ry="11.2" fill="#2c2432" />
                    <ellipse cx="0" cy="0.6" rx="9.4" ry="9.8" fill="url(#rc-eye-iris)" />
                    <ellipse cx="0" cy="-0.4" rx="4.7" ry="5.8" fill="#131c3d" />
                    <!-- Luminous lower crescent reflection -->
                    <path
                      d="M-6.6 3.8 A7.8 6.8 0 0 0 6.6 3.8 A6.6 4.2 0 0 1 -6.6 3.8 Z"
                      fill="#b8dcff"
                      fill-opacity="0.72"
                    />
                    <!-- Glossy specular catchlights -->
                    <ellipse cx="-3.6" cy="-4.2" rx="3.1" ry="2.6" fill="#ffffff" />
                    <circle cx="4.2" cy="4.4" r="1.6" fill="#eef6ff" />
                    <path d="M4.2 -5 L4.9 -3.2 L6.7 -2.5 L4.9 -1.8 L4.2 0 L3.5 -1.8 L1.7 -2.5 L3.5 -3.2 Z" fill="#ffffff" fill-opacity="0.92" />
                    <!-- Curved upper lash line -->
                    <path
                      d="M-11 -3 C-7 -12 7 -12 11 -3"
                      fill="none"
                      stroke="#3d2f38"
                      stroke-width="2.1"
                      stroke-linecap="round"
                    />
                  </g>
                  <!-- Right Eye -->
                  <g transform="translate(141 82)">
                    <ellipse cx="0" cy="0" rx="10.6" ry="11.2" fill="#2c2432" />
                    <ellipse cx="0" cy="0.6" rx="9.4" ry="9.8" fill="url(#rc-eye-iris)" />
                    <ellipse cx="0" cy="-0.4" rx="4.7" ry="5.8" fill="#131c3d" />
                    <path
                      d="M-6.6 3.8 A7.8 6.8 0 0 0 6.6 3.8 A6.6 4.2 0 0 1 -6.6 3.8 Z"
                      fill="#b8dcff"
                      fill-opacity="0.72"
                    />
                    <ellipse cx="-3.6" cy="-4.2" rx="3.1" ry="2.6" fill="#ffffff" />
                    <circle cx="4.2" cy="4.4" r="1.6" fill="#eef6ff" />
                    <path d="M4.2 -5 L4.9 -3.2 L6.7 -2.5 L4.9 -1.8 L4.2 0 L3.5 -1.8 L1.7 -2.5 L3.5 -3.2 Z" fill="#ffffff" fill-opacity="0.92" />
                    <path
                      d="M-11 -3 C-7 -12 7 -12 11 -3"
                      fill="none"
                      stroke="#3d2f38"
                      stroke-width="2.1"
                      stroke-linecap="round"
                    />
                  </g>
                </g>

                <!-- Happy curved ^ ^ eyes when petted -->
                <g v-else>
                  <path
                    d="M89 85 Q99 73 109 85"
                    fill="none"
                    stroke="#43343c"
                    stroke-width="2.8"
                    stroke-linecap="round"
                  />
                  <path d="M89 83 L86 80" stroke="#43343c" stroke-width="1.6" stroke-linecap="round" />
                  <path
                    d="M131 85 Q141 73 151 85"
                    fill="none"
                    stroke="#43343c"
                    stroke-width="2.8"
                    stroke-linecap="round"
                  />
                  <path d="M151 83 L154 80" stroke="#43343c" stroke-width="1.6" stroke-linecap="round" />
                </g>

                <!-- Warm rosy cheek blush -->
                <ellipse
                  cx="84"
                  cy="96"
                  rx="8.5"
                  ry="4.2"
                  fill="#f48ca3"
                  :fill-opacity="isPetting ? 0.68 : 0.28"
                  class="transition-opacity duration-200"
                />
                <ellipse
                  cx="156"
                  cy="96"
                  rx="8.5"
                  ry="4.2"
                  fill="#f48ca3"
                  :fill-opacity="isPetting ? 0.68 : 0.28"
                  class="transition-opacity duration-200"
                />

                <!-- Cute pink nose & :3 mouth -->
                <path
                  d="M116.5 92.2 C117.6 90.6 122.4 90.6 123.5 92.2 C123.8 93.8 121.2 96 120 96.4 C118.8 96 116.2 93.8 116.5 92.2 Z"
                  fill="#e18197"
                />
                <ellipse cx="118.8" cy="92.2" rx="1.2" ry="0.6" fill="#ffd9e2" fill-opacity="0.85" />
                <path
                  d="M112.5 99.5 Q116.2 104 120 98.8 Q123.8 104 127.5 99.5"
                  fill="none"
                  stroke="#5b4750"
                  stroke-width="1.75"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                />

                <!-- Graceful whiskers -->
                <g stroke="#8e7d84" stroke-opacity="0.54" stroke-width="1.15" stroke-linecap="round" fill="none">
                  <path d="M80 93 Q66 90 55 91" />
                  <path d="M79 98 Q65 98 53 101" />
                  <path d="M81 103 Q69 105 59 110" />
                  <path d="M160 93 Q174 90 185 91" />
                  <path d="M161 98 Q175 98 187 101" />
                  <path d="M159 103 Q171 105 181 110" />
                </g>
              </g>
            </g>
          </g>

          <!-- Floating hearts & sparkles on click -->
          <g v-if="isPetting" :key="petCount" aria-hidden="true">
            <path
              class="animate-cat-heart"
              d="M90 38 C90 33.8 84.5 32 82.2 35.8 C79.8 32 74.3 33.8 74.3 38 C74.3 43 82.2 47.4 82.2 47.4 C82.2 47.4 90 43 90 38 Z"
              fill="#f76d85"
            />
            <path
              class="animate-cat-heart"
              style="animation-delay: 140ms"
              d="M162 34 C162 30.6 157.8 29.2 156 32.2 C154.2 29.2 150 30.6 150 34 C150 37.8 156 41.2 156 41.2 C156 41.2 162 37.8 162 34 Z"
              fill="#9dc2fc"
            />
            <path
              class="animate-cat-heart"
              style="animation-delay: 240ms"
              d="M120 18 L122.4 24.4 L128.8 26.8 L122.4 29.2 L120 35.6 L117.6 29.2 L111.2 26.8 L117.6 24.4 Z"
              fill="#fae3a2"
            />
            <path
              class="animate-cat-heart"
              style="animation-delay: 310ms"
              d="M104 26 L105.5 30 L109.5 31.5 L105.5 33 L104 37 L102.5 33 L98.5 31.5 L102.5 30 Z"
              fill="#d5b2fa"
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
