import { en, zh_tw } from '@nuxt/ui/locale'
import { MESSAGES, type SiteLocale } from '~/locales/messages'

const STORAGE_KEY = 'lang'

function normalizeLocale(raw: string | null | undefined): SiteLocale {
  if (!raw) return 'zh-TW'
  const lower = raw.toLowerCase()
  if (lower.startsWith('zh')) return 'zh-TW'
  return 'en'
}

export function useSiteLocale() {
  const locale = useState<SiteLocale>('site-locale', () => 'zh-TW')
  const initialized = useState<boolean>('site-locale-init', () => false)

  const messages = computed(() => MESSAGES[locale.value])
  const uiLocale = computed(() => (locale.value === 'zh-TW' ? zh_tw : en))

  function initLocale() {
    if (!import.meta.client || initialized.value) return
    initialized.value = true
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY)
      locale.value = normalizeLocale(saved || window.navigator.language)
    } catch {
      locale.value = 'zh-TW'
    }
  }

  function setLocale(next: SiteLocale) {
    locale.value = next
    if (import.meta.client) {
      try {
        window.localStorage.setItem(STORAGE_KEY, next)
      } catch {
        // Ignore storage quota or private-mode restriction
      }
    }
  }

  function toggleLocale() {
    setLocale(locale.value === 'zh-TW' ? 'en' : 'zh-TW')
  }

  return {
    locale,
    messages,
    uiLocale,
    initLocale,
    setLocale,
    toggleLocale
  }
}
