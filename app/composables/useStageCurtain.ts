export function useStageCurtain() {
  const isOpen = useState<boolean>('stage-curtain-open', () => false)
  const started = useState<boolean>('stage-curtain-started', () => false)

  function openCurtain() {
    if (!import.meta.client || started.value) return
    started.value = true

    const reducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches

    const delay = reducedMotion ? 80 : 920
    window.setTimeout(() => {
      isOpen.value = true
    }, delay)
  }

  return {
    isOpen,
    openCurtain
  }
}
