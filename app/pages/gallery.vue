<script setup lang="ts">
import { PROJECTS, PROJECT_ORGS, type ProjectItem, type ProjectOrg } from '~/data/projects'

const { messages, locale } = useSiteLocale()

useHead(() => ({
  title: `${messages.value.gallery.heading} - ${messages.value.fullName}`
}))

type CategoryFilter = 'all' | ProjectItem['category']
type OrgFilter = 'all' | ProjectOrg

const selectedCategory = ref<CategoryFilter>('all')
const selectedOrg = ref<OrgFilter>('all')
const query = ref('')

const categories = computed(() => [
  { key: 'all' as const, label: messages.value.gallery.filterAll },
  { key: 'protocol' as const, label: messages.value.gallery.filterProtocol },
  { key: 'runtime' as const, label: messages.value.gallery.filterRuntime },
  { key: 'web' as const, label: messages.value.gallery.filterWeb },
  { key: 'community' as const, label: messages.value.gallery.filterCommunity },
  { key: 'tools' as const, label: messages.value.gallery.filterTools }
])

const orgOptions = computed(() => [
  { key: 'all' as const, label: messages.value.gallery.orgAll },
  ...PROJECT_ORGS.map((org) => ({ key: org, label: org }))
])

const filteredProjects = computed(() => {
  const q = query.value.trim().toLowerCase()
  return PROJECTS.filter((project) => {
    const matchesCategory =
      selectedCategory.value === 'all' || project.category === selectedCategory.value
    if (!matchesCategory) return false
    const matchesOrg = selectedOrg.value === 'all' || project.org === selectedOrg.value
    if (!matchesOrg) return false
    if (!q) return true
    const desc = project.description[locale.value].toLowerCase()
    return (
      project.title.toLowerCase().includes(q) ||
      project.org.toLowerCase().includes(q) ||
      desc.includes(q) ||
      project.tags.some((tag) => tag.toLowerCase().includes(q))
    )
  })
})

function resetFilters() {
  selectedCategory.value = 'all'
  selectedOrg.value = 'all'
  query.value = ''
}

function resolveLinkLabel(title: string) {
  if (title === 'Go') return messages.value.gallery.linkDemo
  if (title === 'Source Code') return messages.value.gallery.linkSource
  return title
}
</script>

<template>
  <div class="relative min-h-[calc(100vh-8rem)] tsukuyomi-backdrop">
    <UContainer class="py-14 sm:py-20">
      <div class="text-center max-w-2xl mx-auto mb-10">
        <h1 class="font-stage text-3xl sm:text-4xl font-bold tracking-[0.16em] text-highlighted">
          {{ messages.gallery.heading }}
        </h1>
        <div class="w-16 h-[2px] tsukuyomi-hairline mx-auto my-4" aria-hidden="true" />
        <p class="text-sm sm:text-base text-muted">
          {{ messages.gallery.description }}
          <span class="mx-1.5 opacity-60">·</span>
          <span class="font-mono text-xs text-primary">
            {{ filteredProjects.length }} / {{ PROJECTS.length }} {{ messages.gallery.projectCount }}
          </span>
        </p>
      </div>

      <div class="space-y-4 mb-10">
        <div class="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4">
          <div class="flex flex-wrap items-center gap-2">
            <UButton
              v-for="cat in categories"
              :key="cat.key"
              :label="cat.label"
              size="sm"
              :color="selectedCategory === cat.key ? 'primary' : 'neutral'"
              :variant="selectedCategory === cat.key ? 'solid' : 'outline'"
              class="font-stage tracking-wide"
              @click="selectedCategory = cat.key"
            />
          </div>

          <UInput
            v-model="query"
            icon="i-lucide-search"
            :placeholder="messages.gallery.searchPlaceholder"
            class="w-full sm:w-64"
          />
        </div>

        <div class="flex flex-wrap items-center gap-1.5 pt-2 border-t border-muted">
          <UButton
            v-for="org in orgOptions"
            :key="org.key"
            :label="org.label"
            size="xs"
            :color="selectedOrg === org.key ? 'secondary' : 'neutral'"
            :variant="selectedOrg === org.key ? 'soft' : 'ghost'"
            class="font-mono text-[11px]"
            @click="selectedOrg = org.key"
          />
        </div>
      </div>

      <div v-if="filteredProjects.length" class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <article
          v-for="project in filteredProjects"
          :key="project.id"
          class="relative flex flex-col justify-between bg-elevated/80 border border-default p-6 transition-colors duration-200 hover:border-accented"
        >
          <div class="absolute top-0 inset-x-0 h-[2.5px] tsukuyomi-hairline opacity-80" aria-hidden="true" />

          <div>
            <div class="flex items-center justify-between gap-2 mb-2">
              <UBadge
                :label="project.org"
                color="secondary"
                variant="subtle"
                size="xs"
                class="font-mono text-[10px]"
              />
              <span
                v-if="project.stars"
                class="inline-flex items-center gap-1 font-mono text-[11px] text-muted"
              >
                <UIcon name="i-lucide-star" class="size-3 text-warning" />
                {{ project.stars }}
              </span>
            </div>

            <h2 class="font-stage text-xl font-bold tracking-wide text-highlighted">
              {{ project.title }}
            </h2>
            <p class="mt-2.5 text-sm text-toned leading-relaxed">
              {{ project.description[locale] }}
            </p>
            <div class="flex flex-wrap gap-1.5 mt-4">
              <UBadge
                v-for="tag in project.tags"
                :key="tag"
                :label="tag"
                color="neutral"
                variant="subtle"
                size="sm"
                class="font-mono text-[11px]"
              />
            </div>
          </div>

          <div class="flex flex-wrap items-center gap-2 mt-6 pt-4 border-t border-muted">
            <UButton
              v-for="link in project.links"
              :key="link.href"
              :to="link.href"
              target="_blank"
              rel="noopener noreferrer"
              :label="resolveLinkLabel(link.title)"
              :icon="link.href.includes('github.com') ? 'i-simple-icons-github' : 'i-lucide-external-link'"
              :color="link.primary ? 'primary' : 'neutral'"
              :variant="link.primary ? 'solid' : 'outline'"
              size="sm"
              class="font-stage tracking-wide"
            />
          </div>
        </article>
      </div>

      <div
        v-else
        class="max-w-md mx-auto text-center py-16 px-6 bg-elevated/70 border border-default space-y-4"
      >
        <UIcon name="i-lucide-moon" class="size-8 text-primary mx-auto" />
        <h2 class="font-stage text-lg font-semibold text-highlighted">
          {{ messages.gallery.emptyTitle }}
        </h2>
        <p class="text-sm text-muted">
          {{ messages.gallery.emptyDescription }}
        </p>
        <UButton
          :label="messages.gallery.clearFilter"
          color="primary"
          variant="soft"
          size="sm"
          @click="resetFilters"
        />
      </div>
    </UContainer>
  </div>
</template>
