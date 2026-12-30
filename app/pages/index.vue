<script setup lang="ts">
import { SOCIAL_LINKS } from '~/data/social'

const { messages, locale } = useSiteLocale()
const route = useRoute()

useHead(() => ({
  title: messages.value.fullName
}))

const typedHeadline = ref('')
let typingTimer: ReturnType<typeof setTimeout> | null = null

function startTypewriter(fullText: string) {
  if (typingTimer) {
    clearTimeout(typingTimer)
    typingTimer = null
  }
  if (!import.meta.client) {
    typedHeadline.value = fullText
    return
  }
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  if (reducedMotion) {
    typedHeadline.value = fullText
    return
  }
  typedHeadline.value = ''
  const chars = Array.from(fullText)
  let idx = 0

  const step = () => {
    if (idx <= chars.length) {
      typedHeadline.value = chars.slice(0, idx).join('')
      idx += 1
      typingTimer = setTimeout(step, 68)
    }
  }
  typingTimer = setTimeout(step, 380)
}

watch(
  () => messages.value.hero.headline,
  (next) => {
    if (import.meta.client) {
      startTypewriter(next)
    } else {
      typedHeadline.value = next
    }
  },
  { immediate: true }
)

onMounted(() => {
  const slug = typeof route.query.add === 'string' ? route.query.add.trim().toLowerCase() : ''
  if (slug) {
    const matched = SOCIAL_LINKS.find((item) => item.slug === slug)
    if (matched && matched.href.startsWith('https://')) {
      window.location.replace(matched.href)
      return
    }
  }
  startTypewriter(messages.value.hero.headline)
})

onBeforeUnmount(() => {
  if (typingTimer) {
    clearTimeout(typingTimer)
  }
})

function accentTopClass(accent: 'yachiyo' | 'moonmist' | 'torii') {
  if (accent === 'moonmist') return 'bg-secondary'
  if (accent === 'torii') return 'bg-error'
  return 'bg-primary'
}

function accentIconClass(accent: 'yachiyo' | 'moonmist' | 'torii') {
  if (accent === 'moonmist') return 'text-secondary border-secondary/30 bg-secondary/10'
  if (accent === 'torii') return 'text-error border-error/30 bg-error/10'
  return 'text-primary border-primary/30 bg-primary/10'
}
</script>

<template>
  <div class="relative overflow-hidden">
    <section class="relative tsukuyomi-backdrop tsukuyomi-grid border-b border-default">
      <div
        class="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 size-[520px] sm:size-[680px] rounded-full border border-primary/15"
        aria-hidden="true"
      />
      <div
        class="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 size-[360px] sm:size-[480px] rounded-full border border-dashed border-secondary/20 animate-moon-orbit"
        aria-hidden="true"
      />

      <UContainer class="relative z-10 py-16 sm:py-24 lg:py-28">
        <div class="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <div class="lg:col-span-7 space-y-6 text-center lg:text-left">
            <div class="inline-flex items-center gap-2 font-stage text-sm tracking-[0.26em] text-primary">
              <span>不知火</span>
              <span class="text-xs opacity-70">◇</span>
              <span>Shiranui</span>
            </div>

            <h1
              class="font-stage text-[clamp(1.12rem,4.5vw,1.65rem)] sm:text-[clamp(1.65rem,3vw,2.15rem)] lg:text-[clamp(1.75rem,2.45vw,2.35rem)] font-bold tracking-[0.04em] sm:tracking-[0.06em] text-highlighted leading-[1.35] whitespace-nowrap min-h-[1.4em]"
            >
              <span class="typing-cursor">{{ typedHeadline || messages.hero.headline }}</span>
            </h1>

            <p class="font-stage text-base sm:text-lg text-toned leading-relaxed max-w-xl mx-auto lg:mx-0">
              {{ messages.hero.subhead }}
            </p>

            <div class="flex flex-wrap items-center justify-center lg:justify-start gap-3 pt-2">
              <UButton
                to="/gallery"
                color="primary"
                variant="solid"
                size="lg"
                icon="i-lucide-sparkles"
                :label="messages.hero.ctaPrimary"
                class="font-stage tracking-wider"
              />
              <UButton
                to="#social"
                color="neutral"
                variant="outline"
                size="lg"
                icon="i-lucide-compass"
                :label="messages.hero.ctaSecondary"
                class="font-stage tracking-wider"
              />
            </div>
          </div>

          <div class="lg:col-span-5 flex justify-center lg:justify-end">
            <div class="relative p-3 bg-elevated/90 border border-default tsukuyomi-frame">
              <div class="absolute -top-[3px] inset-x-5 h-[3px] tsukuyomi-hairline" aria-hidden="true" />
              <img
                src="/assets/images/avatar.webp"
                :alt="messages.fullName"
                width="300"
                height="300"
                class="block w-60 h-60 sm:w-72 sm:h-72 object-cover border border-muted"
              >
              <img
                src="/assets/images/wing.svg"
                alt=""
                aria-hidden="true"
                width="54"
                height="48"
                class="hidden dark:block pointer-events-none select-none absolute -right-3.5 -bottom-2.5 w-13 h-auto opacity-80 drop-shadow"
              >
              <svg
                viewBox="0 0 64 64"
                width="48"
                height="48"
                aria-hidden="true"
                class="block dark:hidden pointer-events-none select-none absolute -right-3 -bottom-2.5 w-11 h-11 opacity-90 drop-shadow"
              >
                <defs>
                  <linearGradient id="yachiyo-charm-grad" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stop-color="#9DC2FC" />
                    <stop offset="55%" stop-color="#7DA5F8" />
                    <stop offset="100%" stop-color="#BE8AF1" />
                  </linearGradient>
                </defs>
                <path
                  d="M39 10A22 22 0 1 0 51 44A17.5 17.5 0 1 1 39 10Z"
                  fill="url(#yachiyo-charm-grad)"
                />
                <polygon points="46,16 48,21 53,23 48,25 46,30 44,25 39,23 44,21" fill="#DFB96E" />
              </svg>
            </div>
          </div>
        </div>
      </UContainer>
    </section>

    <section id="about" class="border-b border-default bg-muted/40">
      <UContainer class="py-14 sm:py-18">
        <div class="max-w-3xl space-y-5">
          <div class="flex items-center gap-3">
            <span class="w-[3px] h-7 bg-primary rounded-full" aria-hidden="true" />
            <h2 class="font-stage text-2xl sm:text-3xl font-bold tracking-[0.12em] text-highlighted">
              {{ messages.fullName }}
            </h2>
          </div>

          <AliasBar />

          <div class="space-y-2.5 pt-2 text-base text-toned leading-relaxed">
            <p v-for="(line, idx) in messages.profile.bio" :key="`${locale}-bio-${idx}`">
              {{ line }}
            </p>
          </div>
        </div>
      </UContainer>
    </section>

    <section id="talents" class="border-b border-default">
      <UContainer class="py-16 sm:py-22">
        <div class="text-center mb-12">
          <h2 class="font-stage text-2xl sm:text-3xl font-bold tracking-[0.16em] text-highlighted">
            {{ messages.talents.heading }}
          </h2>
          <div class="w-16 h-[2px] tsukuyomi-hairline mx-auto mt-4" aria-hidden="true" />
        </div>

        <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
          <article
            v-for="pillar in messages.talents.pillars"
            :key="pillar.key"
            class="relative bg-elevated/70 border border-default p-6 sm:p-7 transition-colors duration-200 hover:border-accented"
          >
            <div
              class="absolute top-0 inset-x-0 h-[2.5px]"
              :class="accentTopClass(pillar.accent)"
              aria-hidden="true"
            />
            <div class="flex items-center gap-3 mb-4">
              <span
                class="inline-flex items-center justify-center size-9 rounded-md border"
                :class="accentIconClass(pillar.accent)"
              >
                <UIcon :name="pillar.icon" class="size-4.5" />
              </span>
              <h3 class="font-stage text-lg font-semibold tracking-wider text-highlighted">
                {{ pillar.title }}
              </h3>
            </div>
            <ul class="space-y-2 text-sm sm:text-[15px] text-toned leading-relaxed">
              <li v-for="(point, pIdx) in pillar.points" :key="pIdx" class="flex items-start gap-2.5">
                <span class="text-primary/70 text-[10px] mt-1.5 shrink-0" aria-hidden="true">◇</span>
                <span>{{ point }}</span>
              </li>
            </ul>
          </article>
        </div>
      </UContainer>
    </section>

    <section id="social" class="border-b border-default bg-muted/35">
      <UContainer class="py-16 sm:py-22">
        <div class="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div class="lg:col-span-7 space-y-6">
            <div>
              <h2 class="font-stage text-2xl font-bold tracking-[0.14em] text-highlighted">
                {{ messages.social.heading }}
              </h2>
              <p class="mt-2 text-sm sm:text-base text-muted">
                {{ messages.social.description }}
              </p>
            </div>

            <div class="flex flex-wrap gap-2.5">
              <UButton
                v-for="item in SOCIAL_LINKS"
                :id="item.slug"
                :key="item.slug"
                :to="item.href"
                target="_blank"
                rel="noopener noreferrer"
                :icon="item.icon"
                :label="item.title"
                color="neutral"
                variant="outline"
                size="md"
                class="font-stage tracking-wide bg-elevated/80 hover:border-primary/60"
              />
            </div>
          </div>

          <div class="lg:col-span-5">
            <div class="relative p-6 sm:p-7 bg-elevated/80 border border-default">
              <div class="absolute top-0 inset-x-0 h-[2px] tsukuyomi-hairline" aria-hidden="true" />
              <h2 class="font-stage text-xl font-bold tracking-[0.12em] text-highlighted">
                {{ messages.contact.heading }}
              </h2>
              <p class="mt-2 text-sm text-muted leading-relaxed">
                {{ messages.contact.description }}
              </p>
              <div class="mt-5">
                <UButton
                  to="mailto:supersonic@livemail.tw"
                  icon="i-lucide-mail"
                  :label="messages.contact.button"
                  color="primary"
                  variant="soft"
                  size="md"
                  class="font-mono text-xs sm:text-sm"
                />
              </div>
            </div>
          </div>
        </div>
      </UContainer>
    </section>

    <section class="py-16 sm:py-22">
      <UContainer>
        <div class="text-center max-w-2xl mx-auto mb-10">
          <h2 class="font-stage text-2xl font-bold tracking-[0.14em] text-highlighted">
            {{ messages.credit.heading }}
          </h2>
          <div class="w-14 h-[2px] tsukuyomi-hairline mx-auto my-4" aria-hidden="true" />
          <p class="text-sm sm:text-base text-muted leading-relaxed">
            {{ messages.credit.avatarNotice }}
          </p>
        </div>

        <div class="max-w-4xl mx-auto">
          <div class="relative p-2.5 sm:p-3 bg-elevated border border-default tsukuyomi-frame">
            <div class="absolute top-0 inset-x-0 h-[2.5px] tsukuyomi-hairline" aria-hidden="true" />
            <div class="aspect-video w-full overflow-hidden border border-muted bg-black">
              <iframe
                src="https://www.youtube.com/embed/h5XQqKuek5A"
                title="星降る海"
                loading="lazy"
                class="w-full h-full border-0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                referrerpolicy="strict-origin-when-cross-origin"
                allowfullscreen
              />
            </div>
          </div>
          <p class="mt-3 text-center font-stage text-xs sm:text-sm tracking-wider text-muted">
            {{ messages.credit.videoCaption }}
          </p>
        </div>
      </UContainer>
    </section>
  </div>
</template>
