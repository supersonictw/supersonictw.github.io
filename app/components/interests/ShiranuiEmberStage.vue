<script setup lang="ts">
const { messages } = useSiteLocale()
</script>

<template>
  <article
    class="relative flex flex-col justify-between overflow-hidden bg-elevated/85 border border-default p-6 transition-colors duration-200 hover:border-accented"
  >
    <div class="absolute top-0 inset-x-0 h-[2px] shiranui-ember-bar" aria-hidden="true" />

    <div class="flex flex-wrap items-center justify-between gap-2 mb-3">
      <div class="flex items-center gap-2">
        <UIcon name="i-lucide-flame" class="size-4.5 text-error" />
        <h3 class="font-stage text-lg font-bold tracking-wide text-highlighted">
          {{ messages.interests.shiranui.title }}
        </h3>
      </div>
      <UBadge
        :label="messages.interests.shiranui.sub"
        color="error"
        variant="subtle"
        size="sm"
        class="rounded-full font-stage"
      />
    </div>

    <p class="text-sm text-toned leading-relaxed">
      {{ messages.interests.shiranui.desc }}
    </p>
  </article>
</template>
