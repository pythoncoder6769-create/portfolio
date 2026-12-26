import { useEffect } from 'react'
import { ScrollTrigger } from '../lib/gsap'
import { destroyLenis, initLenis, scrollToTarget } from '../lib/lenis'

export function useSmoothScroll(): void {
  useEffect(() => {
    initLenis()

    const handleAnchorClick = (event: MouseEvent) => {
      if (
        event.defaultPrevented ||
        event.button !== 0 ||
        event.metaKey ||
        event.ctrlKey ||
        event.shiftKey ||
        event.altKey
      ) {
        return
      }

      const origin = event.target
      if (!(origin instanceof Element)) return

      const anchor = origin.closest<HTMLAnchorElement>('a[href^="#"]')
      if (!anchor) return

      if (anchor.classList.contains('skip-link')) return

      const hash = anchor.getAttribute('href')
      if (!hash || hash === '#') return

      const target = document.querySelector<HTMLElement>(hash)
      if (!target) return

      event.preventDefault()
      scrollToTarget(target)
      window.history.replaceState(null, '', hash)
    }

    document.addEventListener('click', handleAnchorClick)

    let cancelled = false
    const refreshAfterFonts = async () => {
      try {
        await document.fonts.ready
        if (!cancelled) ScrollTrigger.refresh()
      } catch {
        return
      }
    }

    void refreshAfterFonts()

    return () => {
      cancelled = true
      document.removeEventListener('click', handleAnchorClick)
      destroyLenis()
    }
  }, [])
}
