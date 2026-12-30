<script setup lang="ts">
import { FLANDRE_PRISMS, YACHIYO_GEMS } from '~/data/social'

const { messages } = useSiteLocale()
</script>

<template>
  <div
    class="hidden xl:flex fixed left-5 top-1/2 -translate-y-1/2 z-10 flex-col items-center gap-4 pointer-events-none select-none"
    aria-hidden="true"
  >
    <span class="w-px h-14 bg-gradient-to-b from-transparent via-primary/35 to-transparent" />
    <span class="hidden dark:inline stage-rail-text font-stage text-[11px] tracking-[0.3em] text-muted/80">
      {{ messages.rail.roseWhisper }}
    </span>
    <span class="inline dark:hidden stage-rail-text font-stage text-[11px] tracking-[0.3em] text-muted/80">
      {{ messages.rail.flandreWhisper }}
    </span>
    <span class="w-px h-14 bg-gradient-to-b from-transparent via-primary/35 to-transparent" />
  </div>

  <div
    class="hidden xl:flex fixed right-5 top-1/2 -translate-y-1/2 z-10 flex-col items-center gap-4 pointer-events-none select-none"
    aria-hidden="true"
  >
    <span class="w-px h-14 bg-gradient-to-b from-transparent via-secondary/35 to-transparent" />
    <div class="hidden dark:flex flex-col gap-1.5">
      <span
        v-for="(color, idx) in FLANDRE_PRISMS"
        :key="`flandre-${idx}`"
        class="flandre-gem opacity-75"
        :style="{ backgroundColor: color }"
      />
    </div>
    <div class="flex dark:hidden flex-col gap-1.5">
      <span
        v-for="(color, idx) in YACHIYO_GEMS"
        :key="`yachiyo-${idx}`"
        class="flandre-gem opacity-80"
        :style="{ backgroundColor: color }"
      />
    </div>
    <span class="w-px h-14 bg-gradient-to-b from-transparent via-secondary/35 to-transparent" />
  </div>
</template>
