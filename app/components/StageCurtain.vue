<script setup lang="ts">
const { isOpen } = useStageCurtain()
const { messages } = useSiteLocale()
const route = useRoute()

const caption = computed(() => {
  if (route.path.startsWith('/gallery')) return messages.value.curtain.gallery
  if (route.path.startsWith('/interests')) return messages.value.curtain.interests
  if (route.path.startsWith('/locale')) return messages.value.curtain.locale
  return messages.value.curtain.home
})
</script>

<template>
  <div
    class="fixed inset-0 z-[100] flex items-center justify-center overflow-hidden"
    :class="isOpen ? 'pointer-events-none' : 'pointer-events-auto'"
    aria-hidden="true"
  >
    <div
      class="absolute inset-y-0 left-0 w-[50.5%] border-r border-default transition-transform duration-700 ease-[cubic-bezier(0.76,0,0.24,1)] will-change-transform"
      :class="isOpen ? '-translate-x-[102%]' : 'translate-x-0'"
      style="background: var(--tsukuyomi-curtain-surface)"
    >
      <div
        class="absolute inset-y-0 right-0 w-[2.5px] opacity-75"
        style="background: var(--tsukuyomi-vertical-gradient)"
      />
    </div>
    <div
      class="absolute inset-y-0 right-0 w-[50.5%] border-l border-default transition-transform duration-700 ease-[cubic-bezier(0.76,0,0.24,1)] will-change-transform"
      :class="isOpen ? 'translate-x-[102%]' : 'translate-x-0'"
      style="background: var(--tsukuyomi-curtain-surface)"
    >
      <div
        class="absolute inset-y-0 left-0 w-[2.5px] opacity-75"
        style="background: var(--tsukuyomi-vertical-gradient)"
      />
    </div>
    <div
      class="relative z-10 flex flex-col items-center justify-center px-4 transition-all duration-500 ease-out"
      :class="isOpen ? 'opacity-0 scale-105 -translate-y-3' : 'opacity-100 scale-100 translate-y-0'"
    >
      <div class="hidden dark:block">
        <TsukuyomiMoonEmblem />
      </div>
      <img
        src="/assets/images/wing.svg"
        alt=""
        width="171"
        height="150"
        class="block dark:hidden w-40 h-auto animate-moon-float drop-shadow-[0_12px_24px_rgba(200,62,77,0.18)]"
      >
      <p
        class="mt-3 font-stage text-xs sm:text-sm tracking-[0.22em] text-highlighted whitespace-nowrap flex items-center gap-2"
      >
        <span class="text-primary text-[10px]">◇</span>
        <span class="hidden dark:inline">{{ caption }}</span>
        <span class="inline dark:hidden">{{ messages.curtain.flandreCaption }}</span>
        <span class="text-primary text-[10px]">◇</span>
      </p>
    </div>
  </div>
</template>
