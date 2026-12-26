import Lenis from 'lenis'
import { gsap, ScrollTrigger, prefersReducedMotion } from './gsap'

let lenis: Lenis | null = null
let tickerCallback: ((time: number) => void) | null = null

export function initLenis(): Lenis | null {
  if (lenis) return lenis
  if (prefersReducedMotion()) return null
  if (window.matchMedia('(pointer: coarse)').matches) return null

  const instance = new Lenis({
    autoRaf: false,
    lerp: 0.1,
    smoothWheel: true,
    wheelMultiplier: 0.95,
    touchMultiplier: 1.2,
  })

  instance.on('scroll', ScrollTrigger.update)

  tickerCallback = (time: number) => {
    instance.raf(time * 1000)
  }

  gsap.ticker.add(tickerCallback)
  gsap.ticker.lagSmoothing(0)
  lenis = instance

  return instance
}

export function destroyLenis(): void {
  if (tickerCallback) {
    gsap.ticker.remove(tickerCallback)
    tickerCallback = null
  }

  gsap.ticker.lagSmoothing(500, 33)
  lenis?.destroy()
  lenis = null
}

export function getLenis(): Lenis | null {
  return lenis
}

export function scrollToTarget(target: string | HTMLElement): void {
  const element =
    typeof target === 'string' ? document.querySelector<HTMLElement>(target) : target

  if (!element) return

  if (lenis) {
    lenis.scrollTo(element, {
      offset: 0,
      duration: 1.25,
      easing: (t: number) => 1 - Math.pow(1 - t, 4),
    })
    return
  }

  element.scrollIntoView({
    behavior: prefersReducedMotion() ? 'auto' : 'smooth',
    block: 'start',
  })
}
