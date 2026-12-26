import { useCallback, useRef, useState } from 'react'
import { TechShowcase } from '../components/tech/TechShowcase'
import { SectionMarker } from '../components/ui/SectionMarker'
import { TECH_STACK, type TechScrollState } from '../data/tech'
import { useRevealScope } from '../hooks/useRevealScope'
import { gsap, useGSAP } from '../lib/gsap'
import { cn } from '../lib/utils'
import type { TechId } from '../types'

export function Skills() {
  const scope = useRevealScope<HTMLElement>()
  const scrollRef = useRef<TechScrollState>({ progress: 0.5 })
  const [hovered, setHovered] = useState<TechId | null>(null)

  const handleHover = useCallback((id: TechId | null) => setHovered(id), [])

  useGSAP(
    () => {
      const section = scope.current
      if (!section) return

      const mm = gsap.matchMedia()

      mm.add('(prefers-reduced-motion: no-preference)', () => {
        const state = scrollRef.current
        state.progress = 0

        const tween = gsap.to(state, {
          progress: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: section,
            start: 'top bottom',
            end: 'bottom top',
            scrub: 0.6,
            invalidateOnRefresh: true,
          },
        })

        return () => {
          tween.kill()
          state.progress = 0.5
        }
      })
    },
    { scope },
  )

  return (
    <section
      ref={scope}
      id="stack"
      className="section-dark relative bg-ink text-paper"
      aria-labelledby="stack-heading"
    >
      <div className="mx-auto w-full max-w-[1680px] px-5 py-20 sm:px-7 md:px-10 md:py-28 lg:py-36">
        <SectionMarker index="03" label="Stack" />

        <div className="mt-12 grid gap-7 md:mt-16 lg:grid-cols-12 lg:gap-8">
          <h2
            id="stack-heading"
            data-reveal
            data-reveal-lines
            className="text-[clamp(2.5rem,6.6vw,6.8rem)] leading-[0.9] font-medium tracking-[-0.055em] lg:col-span-8"
          >
            <span className="line-mask">
              <span className="line-inner">A small stack,</span>
            </span>
            <span className="line-mask">
              <span className="line-inner">
                used <em className="font-serif font-normal italic">deliberately.</em>
              </span>
            </span>
          </h2>

          <p
            data-reveal
            className="max-w-sm text-[1.02rem] leading-[1.6] text-paper/60 lg:col-span-4 lg:self-end lg:justify-self-end lg:pb-2"
          >
            Things I use to build for the web and on the desktop.
          </p>
        </div>

        <div data-reveal className="mt-12 md:mt-16">
          <TechShowcase scrollRef={scrollRef} onHoverChange={handleHover} />
        </div>

        <ul className="tech-legend" aria-label="Technologies in this showcase">
          {TECH_STACK.map((tech) => (
            <li
              key={tech.id}
              data-tech={tech.id}
              className={cn('tech-legend-item', hovered === tech.id && 'is-active')}
            >
              {tech.name}
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
