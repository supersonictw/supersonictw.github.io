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

    <div class="flex flex-wrap items-center justify-between gap-2 mb-4">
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

    <div class="relative my-1 flex flex-col items-center">
      <button
        type="button"
        class="group relative w-full max-w-[240px] rounded-xl bg-white p-2 shadow-sm ring-1 ring-warning/30 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md hover:ring-warning/55 focus:outline-none focus-visible:ring-2 focus-visible:ring-warning cursor-pointer"
        :aria-label="`${messages.interests.usagi.title} - ${messages.interests.usagi.hint}`"
        @click="handleCheer"
      >
        <div
          class="pointer-events-none absolute top-2.5 right-2.5 z-10 transition-all duration-200"
          :class="isExcited ? 'opacity-100 -translate-y-0.5' : 'opacity-0 translate-y-1'"
          aria-live="polite"
        >
          <span
            class="inline-block rounded-full border border-warning/45 bg-white/95 px-2.5 py-0.5 text-xs font-stage font-bold text-amber-600 shadow-sm"
          >
            {{ messages.interests.usagi.cheer }}
          </span>
        </div>

        <div class="overflow-hidden rounded-lg bg-white aspect-square">
          <img
            src="/assets/images/interests/usagi.webp"
            :alt="messages.interests.usagi.title"
            class="w-full h-full object-cover transition-transform duration-300"
            :class="isExcited ? '-translate-y-1.5 scale-[1.06]' : 'group-hover:scale-[1.03]'"
            loading="lazy"
          >
        </div>

        <div class="mt-2 flex items-center justify-center gap-1.5 text-xs text-slate-600">
          <UIcon name="i-lucide-zap" class="size-3.5 text-warning" />
          <span v-if="cheerCount === 0">{{ messages.interests.usagi.hint }}</span>
          <span v-else class="font-medium text-slate-700">
            {{ messages.interests.usagi.count }} +{{ cheerCount }}
          </span>
        </div>
      </button>
    </div>

    <p class="mt-4 text-sm text-toned leading-relaxed">
      {{ messages.interests.usagi.desc }}
    </p>
  </article>
</template>
