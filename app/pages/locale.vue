<script setup lang="ts">
import type { SiteLocale } from '~/locales/messages'

const { locale, messages, setLocale } = useSiteLocale()
const router = useRouter()

useHead(() => ({
  title: `${messages.value.localePage.heading} - ${messages.value.fullName}`
}))

interface LocaleOption {
  code: SiteLocale
  main: string
  sub: string
}

const options: LocaleOption[] = [
  { code: 'zh-TW', main: '正體中文', sub: 'Traditional Chinese' },
  { code: 'en', main: 'English', sub: 'English' }
]

function chooseLocale(code: SiteLocale) {
  setLocale(code)
  router.push('/')
}
</script>

<template>
  <div class="relative min-h-[calc(100vh-8rem)] flex items-center tsukuyomi-backdrop">
    <UContainer class="py-16">
      <div class="max-w-xl mx-auto text-center space-y-8">
        <div>
          <h1 class="font-stage text-3xl font-bold tracking-[0.16em] text-highlighted">
            {{ messages.localePage.heading }}
          </h1>
          <div class="w-16 h-[2px] tsukuyomi-hairline mx-auto my-4" aria-hidden="true" />
          <p class="text-sm sm:text-base text-muted">
            {{ messages.localePage.description }}
          </p>
        </div>

        <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <button
            v-for="opt in options"
            :key="opt.code"
            type="button"
            class="group relative flex flex-col items-center justify-center p-6 bg-elevated/85 border transition-colors duration-200 cursor-pointer"
            :class="
              locale === opt.code
                ? 'border-primary ring-1 ring-primary/40'
                : 'border-default hover:border-accented'
            "
            @click="chooseLocale(opt.code)"
          >
            <span
              class="absolute top-0 inset-x-0 h-[2px] tsukuyomi-hairline transition-opacity"
              :class="locale === opt.code ? 'opacity-100' : 'opacity-0 group-hover:opacity-60'"
              aria-hidden="true"
            />
            <span class="font-stage text-xl font-bold tracking-wider text-highlighted">
              {{ opt.main }}
            </span>
            <span class="text-xs tracking-wider text-muted mt-1">
              {{ opt.sub }}
            </span>
            <UBadge
              v-if="locale === opt.code"
              :label="messages.localePage.currentBadge"
              color="primary"
              variant="subtle"
              size="xs"
              class="mt-3 rounded-full"
            />
          </button>
        </div>

        <div>
          <UButton
            to="/"
            icon="i-lucide-arrow-left"
            :label="messages.localePage.returnHome"
            color="neutral"
            variant="ghost"
            class="font-stage tracking-wide"
          />
        </div>
      </div>
    </UContainer>
  </div>
</template>
