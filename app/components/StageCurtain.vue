<script setup lang="ts">
const { isOpen, curtainTheme } = useStageCurtain()
const { messages } = useSiteLocale()
const colorMode = useColorMode()
const route = useRoute()

const effectiveTheme = computed<'dark' | 'light'>(() => {
  if (curtainTheme.value) return curtainTheme.value
  return colorMode.value === 'light' ? 'light' : 'dark'
})

const isDarkCurtain = computed(() => effectiveTheme.value === 'dark')

const panelStyle = computed(() => ({
  background: isDarkCurtain.value
    ? 'radial-gradient(circle at 50% 42%, rgba(24, 34, 68, 0.98), rgba(11, 16, 34, 0.99))'
    : 'radial-gradient(circle at 50% 45%, rgba(255, 255, 255, 0.99), rgba(245, 242, 237, 0.99))'
}))

const seamStyle = computed(() => ({
  background: isDarkCurtain.value
    ? 'linear-gradient(180deg, #96c8f8 0%, #7398ec 30%, #b98ae0 62%, #e09ac2 84%, #c84d5c 100%)'
    : 'linear-gradient(180deg, #5ce1e6 0%, #3876f2 14%, #8c52ff 28%, #ff66c4 43%, #ff914d 58%, #ffde59 72%, #7ed957 86%, #5ce1e6 100%)'
}))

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
      class="absolute inset-y-0 left-0 w-[50.5%] border-r transition-transform duration-700 ease-[cubic-bezier(0.76,0,0.24,1)] will-change-transform"
      :class="[
        isOpen ? '-translate-x-[102%]' : 'translate-x-0',
        isDarkCurtain ? 'border-[#96c8f8]/15' : 'border-[#c83e4d]/15'
      ]"
      :style="panelStyle"
    >
      <div
        class="absolute inset-y-0 right-0 w-[2.5px] opacity-80"
        :style="seamStyle"
      />
    </div>
    <div
      class="absolute inset-y-0 right-0 w-[50.5%] border-l transition-transform duration-700 ease-[cubic-bezier(0.76,0,0.24,1)] will-change-transform"
      :class="[
        isOpen ? 'translate-x-[102%]' : 'translate-x-0',
        isDarkCurtain ? 'border-[#96c8f8]/15' : 'border-[#c83e4d]/15'
      ]"
      :style="panelStyle"
    >
      <div
        class="absolute inset-y-0 left-0 w-[2.5px] opacity-80"
        :style="seamStyle"
      />
    </div>
    <div
      class="relative z-10 flex flex-col items-center justify-center px-4 transition-all duration-500 ease-out"
      :class="isOpen ? 'opacity-0 scale-105 -translate-y-3' : 'opacity-100 scale-100 translate-y-0'"
    >
      <TsukuyomiMoonEmblem v-if="isDarkCurtain" />
      <img
        v-else
        src="/assets/images/wing.svg"
        alt=""
        width="171"
        height="150"
        class="w-40 h-auto animate-moon-float drop-shadow-[0_12px_24px_rgba(200,62,77,0.18)]"
      >
      <p
        class="mt-3 font-stage text-xs sm:text-sm tracking-[0.22em] whitespace-nowrap flex items-center gap-2"
        :class="isDarkCurtain ? 'text-[#f7faff]' : 'text-[#1e1b24]'"
      >
        <span :class="isDarkCurtain ? 'text-[#7da5f8]' : 'text-[#c83e4d]'" class="text-[10px]">◇</span>
        <span>{{ isDarkCurtain ? caption : messages.curtain.flandreCaption }}</span>
        <span :class="isDarkCurtain ? 'text-[#7da5f8]' : 'text-[#c83e4d]'" class="text-[10px]">◇</span>
      </p>
    </div>
  </div>
</template>
