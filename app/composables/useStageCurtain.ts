export type CurtainTheme = 'dark' | 'light'

export function useStageCurtain() {
  const isOpen = useState<boolean>('stage-curtain-open', () => false)
  const started = useState<boolean>('stage-curtain-started', () => false)
  const isTransitioning = useState<boolean>('stage-curtain-transitioning', () => false)
  const curtainTheme = useState<CurtainTheme | null>('stage-curtain-theme', () => null)

  function prefersReducedMotion() {
    return (
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    )
  }

  function openCurtain() {
    if (!import.meta.client || started.value) return
    started.value = true

    const delay = prefersReducedMotion() ? 80 : 920
    window.setTimeout(() => {
      isOpen.value = true
    }, delay)
  }

  function playCurtainTransition(targetTheme: CurtainTheme, onClosed: () => void) {
    if (!import.meta.client) {
      onClosed()
      return
    }
    if (isTransitioning.value) return
    isTransitioning.value = true
    curtainTheme.value = targetTheme
    isOpen.value = false

    const reduced = prefersReducedMotion()
    const closeMs = reduced ? 40 : 720
    const holdMs = reduced ? 40 : 280
    const reopenMs = reduced ? 40 : 700

    window.setTimeout(() => {
      onClosed()
      window.setTimeout(() => {
        isOpen.value = true
        window.setTimeout(() => {
          curtainTheme.value = null
          isTransitioning.value = false
        }, reopenMs)
      }, holdMs)
    }, closeMs)
  }

  return {
    isOpen,
    isTransitioning,
    curtainTheme,
    openCurtain,
    playCurtainTransition
  }
}
