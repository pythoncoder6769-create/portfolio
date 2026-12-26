import { useRef, useState, type KeyboardEvent } from 'react'
import { CAPSULE } from '../../data/content'
import { gsap, prefersReducedMotion, useGSAP } from '../../lib/gsap'
import { cn } from '../../lib/utils'

export function FeatureTour() {
  const [activeIndex, setActiveIndex] = useState(0)
  const scopeRef = useRef<HTMLDivElement>(null)
  const imageRef = useRef<HTMLImageElement>(null)
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([])

  const active = CAPSULE.features[activeIndex]

  useGSAP(
    () => {
      const image = imageRef.current
      const scope = scopeRef.current
      if (!image || !scope) return

      const reduced = prefersReducedMotion()
      const feature = CAPSULE.features[activeIndex]

      gsap.to(image, {
        scale: feature.scale,
        transformOrigin: `${feature.originX}% ${feature.originY}%`,
        duration: reduced ? 0 : 0.95,
        ease: 'power3.inOut',
        overwrite: 'auto',
      })

      if (!reduced) {
        gsap.fromTo(
          gsap.utils.toArray<HTMLElement>('[data-feature-anim]', scope),
          { autoAlpha: 0, y: 14 },
          {
            autoAlpha: 1,
            y: 0,
            duration: 0.5,
            stagger: 0.055,
            ease: 'power3.out',
            overwrite: 'auto',
          },
        )
      }
    },
    { dependencies: [activeIndex], scope: scopeRef },
  )

  const selectTab = (index: number) => {
    setActiveIndex(index)
    tabRefs.current[index]?.focus()
  }

  const handleTabKeyDown = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    const last = CAPSULE.features.length - 1
    let next = index

    if (event.key === 'ArrowDown' || event.key === 'ArrowRight') {
      next = index === last ? 0 : index + 1
    } else if (event.key === 'ArrowUp' || event.key === 'ArrowLeft') {
      next = index === 0 ? last : index - 1
    } else if (event.key === 'Home') {
      next = 0
    } else if (event.key === 'End') {
      next = last
    } else {
      return
    }

    event.preventDefault()
    selectTab(next)
  }

  return (
    <div ref={scopeRef} className="feature-tour">
      <div className="feature-copy">
        <h2 id="capsule-features-title" className="capsule-panel-title">
          A player that
          <br />
          does <em className="font-serif font-normal italic">more.</em>
        </h2>

        <div
          role="tablist"
          aria-label="Capsule feature walkthrough"
          aria-orientation="vertical"
          className="feature-tabs"
        >
          {CAPSULE.features.map((feature, index) => {
            const selected = index === activeIndex
            return (
              <button
                key={feature.id}
                ref={(node) => {
                  tabRefs.current[index] = node
                }}
                id={`capsule-tab-${feature.id}`}
                type="button"
                role="tab"
                aria-selected={selected}
                aria-controls="capsule-feature-panel"
                tabIndex={selected ? 0 : -1}
                className={cn('feature-tab', selected && 'is-active')}
                onClick={() => setActiveIndex(index)}
                onKeyDown={(event) => handleTabKeyDown(event, index)}
              >
                <span className="feature-tab-index">{feature.index}</span>
                <span className="feature-tab-label">{feature.label}</span>
                <span className="feature-tab-mark" aria-hidden="true">
                  {selected ? '—' : '+'}
                </span>
              </button>
            )
          })}
        </div>

        <div
          id="capsule-feature-panel"
          role="tabpanel"
          aria-labelledby={`capsule-tab-${active.id}`}
          className="feature-detail"
          aria-live="polite"
        >
          <h3 data-feature-anim className="feature-detail-title">
            {active.title}
          </h3>
          <p data-feature-anim className="feature-detail-copy">
            {active.copy}
          </p>
        </div>
      </div>

      <figure className="frame feature-stage-frame">
        <div className="frame-bar">
          <span>Capsule / {active.label}</span>
          <span>
            {active.index} <span className="opacity-45">/ 04</span>
          </span>
        </div>

        <div className="feature-stage">
          <img
            ref={imageRef}
            src={CAPSULE.screenshots.discover.src}
            alt={CAPSULE.screenshots.discover.alt}
            width={CAPSULE.screenshots.discover.width}
            height={CAPSULE.screenshots.discover.height}
            loading="lazy"
            decoding="async"
            draggable={false}
            className="feature-stage-image"
          />
        </div>

        <figcaption className="frame-bar feature-caption">
          <span data-feature-anim>{active.caption}</span>
        </figcaption>
      </figure>
    </div>
  )
}
