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
  }, 1150)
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

    <div class="flex flex-wrap items-center justify-between gap-2 mb-4">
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

    <div class="relative my-1 flex flex-col items-center">
      <button
        type="button"
        class="group relative w-full max-w-[240px] rounded-xl bg-white p-2 shadow-sm ring-1 ring-primary/25 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md hover:ring-primary/50 focus:outline-none focus-visible:ring-2 focus-visible:ring-primary cursor-pointer"
        :aria-label="`${messages.interests.ragdoll.title} - ${messages.interests.ragdoll.hint}`"
        @click="handlePet"
      >
        <div
          class="pointer-events-none absolute top-2.5 right-2.5 z-10 transition-all duration-200"
          :class="isPetting ? 'opacity-100 -translate-y-0.5' : 'opacity-0 translate-y-1'"
          aria-live="polite"
        >
          <span
            class="inline-block rounded-full border border-primary/35 bg-white/95 px-2.5 py-0.5 text-xs font-stage text-primary shadow-sm"
          >
            {{ messages.interests.ragdoll.purr }}
          </span>
        </div>

        <div class="overflow-hidden rounded-lg bg-white aspect-square">
          <img
            src="/assets/images/interests/ragdoll.webp"
            :alt="messages.interests.ragdoll.title"
            class="w-full h-full object-cover transition-transform duration-300"
            :class="isPetting ? 'scale-[1.06]' : 'group-hover:scale-[1.03]'"
            loading="lazy"
          >
        </div>

        <div class="mt-2 flex items-center justify-center gap-1.5 text-xs text-slate-600">
          <UIcon name="i-lucide-heart" class="size-3.5 text-primary" />
          <span v-if="petCount === 0">{{ messages.interests.ragdoll.hint }}</span>
          <span v-else class="font-medium text-slate-700">
            {{ messages.interests.ragdoll.petCount }} {{ petCount }}
          </span>
        </div>
      </button>
    </div>

    <p class="mt-4 text-sm text-toned leading-relaxed">
      {{ messages.interests.ragdoll.desc }}
    </p>
  </article>
</template>
