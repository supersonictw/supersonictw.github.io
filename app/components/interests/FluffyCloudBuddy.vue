<script setup lang="ts">
const { messages } = useSiteLocale()
</script>

<template>
  <article
    class="relative flex flex-col justify-between overflow-hidden bg-elevated/85 border border-default p-6 transition-colors duration-200 hover:border-accented"
  >
    <div class="absolute top-0 inset-x-0 h-[2px] bg-secondary" aria-hidden="true" />

    <div class="flex flex-wrap items-center justify-between gap-2 mb-3">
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

    <p class="text-sm text-toned leading-relaxed">
      {{ messages.interests.cloudBuddy.desc }}
    </p>
  </article>
</template>
