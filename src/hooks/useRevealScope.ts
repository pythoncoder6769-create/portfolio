import { useRef } from 'react'
import { gsap, useGSAP } from '../lib/gsap'

export function useRevealScope<T extends HTMLElement>() {
  const scope = useRef<T>(null)

  useGSAP(
    () => {
      const root = scope.current
      if (!root) return

      const mm = gsap.matchMedia()

      mm.add('(prefers-reduced-motion: no-preference)', () => {
        const elements = gsap.utils.toArray<HTMLElement>('[data-reveal]', root)

        elements.forEach((element) => {
          if (element.hasAttribute('data-reveal-lines')) {
            const lines = gsap.utils.toArray<HTMLElement>('.line-inner', element)
            if (!lines.length) return

            gsap.from(lines, {
              yPercent: 112,
              duration: 1.05,
              ease: 'power4.out',
              stagger: 0.075,
              scrollTrigger: {
                trigger: element,
                start: 'top 82%',
                once: true,
              },
            })
            return
          }

          gsap.from(element, {
            y: 26,
            opacity: 0,
            duration: 0.85,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: element,
              start: 'top 90%',
              once: true,
            },
          })
        })
      }, scope)
    },
    { scope },
  )

  return scope
}
