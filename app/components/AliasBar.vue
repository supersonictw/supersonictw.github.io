<script setup lang="ts">
import { EXTRA_ALIASES, PRIMARY_ALIASES } from '~/data/social'

const { messages } = useSiteLocale()
const expanded = ref(false)
</script>

<template>
  <div class="flex flex-wrap items-center gap-1.5">
    <span class="font-stage text-xs tracking-[0.14em] text-muted mr-1">
      {{ messages.profile.aka }}
    </span>
    <UBadge
      v-for="alias in PRIMARY_ALIASES"
      :key="alias"
      :label="alias"
      color="primary"
      variant="subtle"
      size="md"
      class="rounded-full font-stage tracking-wide"
    />
    <template v-if="expanded">
      <UBadge
        v-for="alias in EXTRA_ALIASES"
        :key="alias"
        :label="alias"
        color="secondary"
        variant="soft"
        size="md"
        class="rounded-full font-stage tracking-wide"
      />
    </template>
    <UButton
      size="xs"
      :color="expanded ? 'secondary' : 'primary'"
      :variant="expanded ? 'soft' : 'outline'"
      class="rounded-full font-stage px-2.5"
      :aria-expanded="expanded"
      aria-label="Toggle aliases"
      @click="expanded = !expanded"
    >
      {{ expanded ? '−' : `+${EXTRA_ALIASES.length}` }}
    </UButton>
  </div>
</template>
