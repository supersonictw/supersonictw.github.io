<script setup lang="ts">
const { messages } = useSiteLocale()

const hopCount = ref(0)
const isHopping = ref(false)
let hopTimer: ReturnType<typeof setTimeout> | null = null

function handleHop() {
  hopCount.value += 1
  isHopping.value = true
  if (hopTimer) {
    clearTimeout(hopTimer)
  }
  hopTimer = setTimeout(() => {
    isHopping.value = false
    hopTimer = null
  }, 1150)
}

onBeforeUnmount(() => {
  if (hopTimer) {
    clearTimeout(hopTimer)
  }
})
</script>

<template>
  <article
    class="relative flex flex-col justify-between overflow-hidden bg-elevated/85 border border-default p-6 transition-colors duration-200 hover:border-accented"
  >
    <div class="absolute top-0 inset-x-0 h-[2px] bg-secondary" aria-hidden="true" />

    <div class="flex flex-wrap items-center justify-between gap-2 mb-4">
      <div class="flex items-center gap-2">
        <UIcon name="i-lucide-cloud" class="size-4.5 text-secondary" />
        <h3 class="font-stage text-lg font-bold tracking-wide text-highlighted">
          {{ messages.interests.cloudBuddy.title }}
        </h3>
      </div>
      <UBadge
        :label="messages.interests.cloudBuddy.sub"
        color="secondary"
        variant="subtle"
        size="sm"
        class="rounded-full font-stage"
      />
    </div>

    <div class="relative my-1 flex flex-col items-center">
      <button
        type="button"
        class="group relative w-full max-w-[240px] rounded-xl bg-white p-2 shadow-sm ring-1 ring-secondary/25 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md hover:ring-secondary/50 focus:outline-none focus-visible:ring-2 focus-visible:ring-secondary cursor-pointer"
        :aria-label="`${messages.interests.cloudBuddy.title} - ${messages.interests.cloudBuddy.hint}`"
        @click="handleHop"
      >
        <div
          class="pointer-events-none absolute top-2.5 right-2.5 z-10 transition-all duration-200"
          :class="isHopping ? 'opacity-100 -translate-y-0.5' : 'opacity-0 translate-y-1'"
          aria-live="polite"
        >
          <span
            class="inline-block rounded-full border border-secondary/35 bg-white/95 px-2.5 py-0.5 text-xs font-stage text-secondary shadow-sm"
          >
            {{ messages.interests.cloudBuddy.happy }}
          </span>
        </div>

        <div class="overflow-hidden rounded-lg bg-white aspect-square">
          <img
            src="/assets/images/interests/cinnamoroll.webp"
            :alt="messages.interests.cloudBuddy.title"
            class="w-full h-full object-cover transition-transform duration-300"
            :class="isHopping ? '-translate-y-1.5 scale-[1.06]' : 'group-hover:scale-[1.03]'"
            loading="lazy"
          >
        </div>

        <div class="mt-2 flex items-center justify-center gap-1.5 text-xs text-slate-600">
          <UIcon name="i-lucide-sparkles" class="size-3.5 text-secondary" />
          <span>{{ messages.interests.cloudBuddy.hint }}</span>
        </div>
      </button>
    </div>

    <p class="mt-4 text-sm text-toned leading-relaxed">
      {{ messages.interests.cloudBuddy.desc }}
    </p>
  </article>
</template>
