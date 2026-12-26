import { useRef } from 'react'
import { ArrowUpRight } from 'lucide-react'
import { CapsuleFilm } from '../components/capsule/CapsuleFilm'
import { FeatureTour } from '../components/capsule/FeatureTour'
import { SectionMarker } from '../components/ui/SectionMarker'
import { CAPSULE } from '../data/content'
import { gsap, ScrollTrigger, useGSAP } from '../lib/gsap'

export function CapsuleShowcase() {
  const sectionRef = useRef<HTMLElement>(null)
  const pinRef = useRef<HTMLDivElement>(null)
  const trackRef = useRef<HTMLDivElement>(null)
  const progressFillRef = useRef<HTMLSpanElement>(null)

  useGSAP(
    () => {
      const section = sectionRef.current
      const pin = pinRef.current
      const track = trackRef.current
      const progressFill = progressFillRef.current
      if (!section || !pin || !track) return

      const mm = gsap.matchMedia()

      mm.add(
        {
          isDesktop: '(min-width: 1024px)',
          reduceMotion: '(prefers-reduced-motion: reduce)',
        },
        (context) => {
          const { isDesktop, reduceMotion } = context.conditions ?? {}

          if (!isDesktop || reduceMotion) return

          pin.classList.add('capsule--horizontal')

          const panels = Array.from(
            track.querySelectorAll<HTMLElement>(':scope > .capsule-panel'),
          )
          const dots = Array.from(
            pin.querySelectorAll<HTMLElement>('[data-capsule-dot]'),
          )

          let activePanel = -1
          let lastPanel = -1

          const syncPanels = (index: number) => {
            if (index === activePanel) return
            activePanel = index
            panels.forEach((panel, panelIndex) => {
              panel.toggleAttribute('inert', panelIndex !== index)
            })
            dots.forEach((dot, dotIndex) => {
              dot.classList.toggle('is-active', dotIndex === index)
            })
          }

          const distance = () => Math.max(0, track.scrollWidth - window.innerWidth)

          const tween = gsap.to(track, {
            x: () => -distance(),
            ease: 'none',
            scrollTrigger: {
              trigger: pin,
              start: 'top top',
              end: () => `+=${distance()}`,
              pin: true,
              scrub: 0.85,
              anticipatePin: 1,
              invalidateOnRefresh: true,
              onRefresh: (self) => {
                if (progressFill) gsap.set(progressFill, { scaleX: self.progress })
                const currentPanel = Math.min(
                  panels.length - 1,
                  Math.round(self.progress * (panels.length - 1)),
                )
                lastPanel = currentPanel
                syncPanels(currentPanel)
              },
              onUpdate: (self) => {
                if (progressFill) gsap.set(progressFill, { scaleX: self.progress })

                const nextPanel = Math.min(
                  panels.length - 1,
                  Math.round(self.progress * (panels.length - 1)),
                )

                if (nextPanel !== lastPanel) {
                  lastPanel = nextPanel
                  syncPanels(nextPanel)
                }
              },
            },
          })

          return () => {
            tween.scrollTrigger?.kill()
            tween.kill()
            pin.classList.remove('capsule--horizontal')
            panels.forEach((panel) => panel.removeAttribute('inert'))
            dots.forEach((dot, dotIndex) => {
              dot.classList.toggle('is-active', dotIndex === 0)
            })
            gsap.set(track, { clearProps: 'transform' })
            if (progressFill) gsap.set(progressFill, { clearProps: 'transform' })
            ScrollTrigger.refresh()
          }
        },
        section,
      )
    },
    { scope: sectionRef },
  )

  return (
    <section
      ref={sectionRef}
      id="work"
      className="capsule-section section-dark bg-ink text-paper"
      aria-labelledby="capsule-title"
    >
      <div ref={pinRef} className="capsule-pin">
        <div ref={trackRef} className="capsule-track">
          <article className="capsule-panel capsule-panel--intro section-dark bg-ink text-paper">
            <div className="capsule-panel-inner">
              <SectionMarker index="02" label="Selected work" meta="Capsule" />

              <div className="capsule-intro-grid">
                <div className="capsule-intro-copy">
                  <div className="capsule-title-row">
                    <img
                      src={CAPSULE.screenshots.logo.src}
                      alt=""
                      width={CAPSULE.screenshots.logo.width}
                      height={CAPSULE.screenshots.logo.height}
                      className="capsule-logo"
                      loading="lazy"
                      decoding="async"
                    />
                    <h2 id="capsule-title" className="capsule-title">
                      Capsule
                    </h2>
                  </div>

                  <p className="capsule-tagline">{CAPSULE.tagline}</p>
                  <p className="capsule-lead">{CAPSULE.description}</p>

                  <ul className="capsule-meta" aria-label="Project overview">
                    {CAPSULE.meta.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>

                  <div className="capsule-actions">
                    <a
                      href={CAPSULE.repoUrl}
                      target="_blank"
                      rel="noreferrer noopener"
                      className="cta cta--solid"
                    >
                      View repository
                      <ArrowUpRight size={16} strokeWidth={1.6} aria-hidden="true" />
                    </a>
                    <p className="capsule-credit capsule-credit--short">
                      A getcapsule project. Huzaif is a contributor — 9 public contributions —{' '}
                      <a
                        href={CAPSULE.creditUrl}
                        target="_blank"
                        rel="noreferrer noopener"
                        className="u-link normal-case"
                      >
                        contributor graph
                      </a>
                    </p>
                  </div>
                </div>

                <figure className="frame capsule-hero-frame">
                  <div className="frame-bar">
                    <span>Capsule / Desktop</span>
                    <span className="opacity-50">Discover</span>
                  </div>
                  <div className="capsule-hero-image-wrap">
                    <img
                      src={CAPSULE.screenshots.discover.src}
                      alt={CAPSULE.screenshots.discover.alt}
                      width={CAPSULE.screenshots.discover.width}
                      height={CAPSULE.screenshots.discover.height}
                      className="capsule-hero-image"
                      loading="lazy"
                      decoding="async"
                    />
                  </div>
                  <figcaption className="frame-bar">
                    <span>Discover view</span>
                    <span className="opacity-50">Windows / Linux</span>
                  </figcaption>
                </figure>
              </div>

              <div className="capsule-panel-foot">
                <span>01 / 03</span>
              </div>
            </div>
          </article>

          <article className="capsule-panel capsule-panel--features section-light bg-paper text-ink">
            <div className="capsule-panel-inner">
              <SectionMarker index="02.1" label="Capsule / Features" />

              <div className="feature-wrap">
                <FeatureTour />
              </div>

              <div className="capsule-panel-foot">
                <span>02 / 03</span>
              </div>
            </div>
          </article>

          <article className="capsule-panel capsule-panel--build section-dark bg-ink text-paper">
            <div className="capsule-panel-inner">
              <SectionMarker index="02.2" label="Capsule / Architecture" />

              <div className="capsule-build-grid">
                <div className="capsule-build-copy">
                  <h2 className="capsule-panel-title">
                    Built in <em className="font-serif font-normal italic">Rust,</em>
                    <br />
                    down to the audio.
                  </h2>

                  <p className="capsule-build-lead">{CAPSULE.architecture}</p>

                  <dl className="capsule-stack" aria-label="Technical stack">
                    {CAPSULE.stack.map((item) => (
                      <div key={item.name} className="capsule-stack-item">
                        <dt>{item.name}</dt>
                        <dd>{item.role}</dd>
                      </div>
                    ))}
                  </dl>

                  <div className="capsule-actions">
                    <a
                      href={CAPSULE.repoUrl}
                      target="_blank"
                      rel="noreferrer noopener"
                      className="cta cta--solid"
                    >
                      Explore on GitHub
                      <ArrowUpRight size={16} strokeWidth={1.6} aria-hidden="true" />
                    </a>
                  </div>

                  <p className="capsule-credit">
                    {CAPSULE.credit}{' '}
                    <a
                      href={CAPSULE.creditUrl}
                      target="_blank"
                      rel="noreferrer noopener"
                      className="u-link normal-case"
                    >
                      See contributors
                      <ArrowUpRight size={12} strokeWidth={1.5} aria-hidden="true" />
                    </a>
                  </p>
                </div>

                <div className="capsule-build-media">
                  <CapsuleFilm />
                </div>
              </div>

              <div className="capsule-panel-foot">
                <span>03 / 03</span>
              </div>
            </div>
          </article>
        </div>

        <div className="capsule-progress" aria-hidden="true">
          <span className="capsule-progress-track">
            <span ref={progressFillRef} className="capsule-progress-fill" />
          </span>
          <span className="capsule-progress-labels">
            <span data-capsule-dot className="is-active">
              01 Intro
            </span>
            <span data-capsule-dot>02 Features</span>
            <span data-capsule-dot>03 Build</span>
          </span>
        </div>
      </div>
    </section>
  )
}
