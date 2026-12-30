<script setup lang="ts">
import type { NavigationMenuItem } from '@nuxt/ui'

const { locale, messages, uiLocale, initLocale, toggleLocale } = useSiteLocale()
const { isTransitioning, openCurtain, playCurtainTransition } = useStageCurtain()
const colorMode = useColorMode()
const route = useRoute()

function toggleColorModeWithCurtain() {
  const next = colorMode.value === 'dark' ? 'light' : 'dark'
  playCurtainTransition(() => {
    colorMode.preference = next
  })
}

const year = new Date().getFullYear()

useHead(() => ({
  htmlAttrs: {
    lang: locale.value
  }
}))

onMounted(() => {
  initLocale()
  openCurtain()
})

const navItems = computed<NavigationMenuItem[]>(() => [
  {
    label: messages.value.nav.home,
    to: '/',
    active: route.path === '/'
  },
  {
    label: messages.value.nav.gallery,
    to: '/gallery',
    active: route.path.startsWith('/gallery')
  },
  {
    label: messages.value.nav.interests,
    to: '/interests',
    active: route.path.startsWith('/interests')
  },
  {
    label: messages.value.nav.locale,
    to: '/locale',
    active: route.path.startsWith('/locale')
  }
])
</script>

<template>
  <UApp :locale="uiLocale">
    <StageCurtain />
    <StageRails />

    <div class="fixed top-0 inset-x-0 h-[2.5px] z-50 tsukuyomi-hairline pointer-events-none" aria-hidden="true" />

    <UHeader
      :ui="{
        root: 'bg-default/80 backdrop-blur-md border-b border-default pt-[2.5px]'
      }"
    >
      <template #title>
        <span class="inline-flex items-center gap-2.5 group">
          <img
            src="/assets/images/avatar.webp"
            :alt="messages.fullName"
            width="34"
            height="34"
            class="size-8 rounded-full object-cover ring-1 ring-primary/40 transition-transform duration-200 group-hover:scale-105"
          >
          <span class="flex flex-col leading-none">
            <span class="font-stage text-base font-bold tracking-[0.14em] text-highlighted">
              {{ messages.brandTitle }}
            </span>
            <span class="font-stage text-[10px] font-semibold tracking-[0.26em] text-primary mt-0.5">
              {{ messages.brandSubtitle }}
            </span>
          </span>
        </span>
      </template>

      <UNavigationMenu :items="navItems" variant="link" />

      <template #right>
        <UButton
          icon="i-lucide-languages"
          :label="locale === 'zh-TW' ? 'EN' : '正體中文'"
          color="neutral"
          variant="ghost"
          size="sm"
          :aria-label="messages.nav.locale"
          @click="toggleLocale"
        />
        <ClientOnly>
          <UButton
            :icon="colorMode.value === 'dark' ? 'i-lucide-moon' : 'i-lucide-sun'"
            color="neutral"
            variant="ghost"
            size="sm"
            :disabled="isTransitioning"
            :aria-label="colorMode.value === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'"
            @click="toggleColorModeWithCurtain"
          />
          <template #fallback>
            <span class="inline-block size-8" aria-hidden="true" />
          </template>
        </ClientOnly>
      </template>

      <template #body>
        <div class="py-2 space-y-4">
          <UNavigationMenu :items="navItems" orientation="vertical" class="-mx-2.5" />
          <USeparator />
          <div class="flex items-center justify-between px-1">
            <span class="font-stage text-xs tracking-[0.2em] text-muted">
              ◇ {{ messages.fullName }} ◇
            </span>
            <UButton
              icon="i-lucide-languages"
              :label="locale === 'zh-TW' ? 'Switch to English' : '切換為正體中文'"
              color="primary"
              variant="soft"
              size="xs"
              @click="toggleLocale"
            />
          </div>
        </div>
      </template>
    </UHeader>

    <UMain>
      <NuxtPage />
    </UMain>

    <UFooter :ui="{ root: 'border-t border-default bg-default/80 backdrop-blur-sm relative' }">
      <template #top>
        <div class="h-[2px] w-full tsukuyomi-hairline opacity-70" aria-hidden="true" />
      </template>

      <template #left>
        <p class="font-stage text-sm text-muted tracking-wide">
          &copy; {{ year }}
          <NuxtLink to="/" class="text-highlighted hover:text-primary transition-colors font-semibold">
            Shiranui
          </NuxtLink>
          <span class="mx-2 text-dimmed">·</span>
          <span class="text-xs text-dimmed">{{ messages.rail.roseWhisper }}</span>
        </p>
      </template>

      <template #right>
        <UButton
          :label="messages.nav.languageLabel"
          icon="i-lucide-globe"
          to="/locale"
          color="neutral"
          variant="ghost"
          size="sm"
        />
        <UButton
          icon="i-simple-icons-github"
          to="https://github.com/supersonictw"
          target="_blank"
          rel="noopener noreferrer"
          color="neutral"
          variant="ghost"
          size="sm"
          aria-label="GitHub"
        />
        <UButton
          icon="i-simple-icons-threads"
          to="https://threads.com/supersonictw"
          target="_blank"
          rel="noopener noreferrer"
          color="neutral"
          variant="ghost"
          size="sm"
          aria-label="Threads"
        />
      </template>
    </UFooter>
  </UApp>
</template>
