<script setup lang="ts">
import type { NuxtError } from '#app'

defineProps<{
  error: NuxtError
}>()

const { messages, uiLocale, initLocale } = useSiteLocale()

onMounted(() => {
  initLocale()
})

function handleReturn() {
  clearError({ redirect: '/' })
}
</script>

<template>
  <UApp :locale="uiLocale">
    <div class="min-h-screen flex items-center justify-center tsukuyomi-backdrop tsukuyomi-grid px-4">
      <div class="relative max-w-md w-full text-center p-8 sm:p-10 bg-elevated/85 border border-default tsukuyomi-frame">
        <div class="absolute top-0 inset-x-0 h-[2.5px] tsukuyomi-hairline" aria-hidden="true" />
        <div class="flex justify-center mb-4">
          <TsukuyomiMoonEmblem />
        </div>
        <p class="font-mono text-xs tracking-[0.26em] text-primary mb-2">
          {{ error.statusCode || 404 }}
        </p>
        <h1 class="font-stage text-2xl font-bold tracking-[0.12em] text-highlighted">
          {{ messages.errorPage.heading }}
        </h1>
        <p class="mt-3 text-sm text-muted leading-relaxed">
          {{ messages.errorPage.description }}
        </p>
        <div class="mt-7">
          <UButton
            icon="i-lucide-home"
            :label="messages.errorPage.returnHome"
            color="primary"
            variant="solid"
            size="md"
            class="font-stage tracking-wider"
            @click="handleReturn"
          />
        </div>
      </div>
    </div>
  </UApp>
</template>
