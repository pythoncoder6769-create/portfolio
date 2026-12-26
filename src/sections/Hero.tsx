import { useRef } from 'react'
import { gsap, useGSAP } from '../lib/gsap'

const NAME = 'HUZAIF'

interface HeroProps {
  introActive: boolean
}

export function Hero({ introActive }: HeroProps) {
  const scopeRef = useRef<HTMLElement>(null)
  const introActiveRef = useRef(introActive)

  useGSAP(
    () => {
      const root = scopeRef.current
      if (!root) return

      const mm = gsap.matchMedia()

      mm.add('(prefers-reduced-motion: no-preference)', () => {
        const q = gsap.utils.selector(root)
        const delay = introActiveRef.current ? 0.92 : 0.12

        const timeline = gsap.timeline({
          delay,
          defaults: { ease: 'power4.out' },
        })

        timeline
          .from(q('.hero-letter'), {
            yPercent: 116,
            duration: 1.12,
            stagger: 0.055,
          })
          .from(q('[data-hero="meta"]'), { autoAlpha: 0, y: -10, duration: 0.7 }, 0.12)
          .from(q('.hero-serif'), { autoAlpha: 0, y: 18, duration: 0.8 }, 0.55)
          .from(q('[data-hero="statement"]'), { autoAlpha: 0, y: 22, duration: 0.85 }, 0.66)
          .from(
            q('.hero-foot-line'),
            { scaleX: 0, duration: 1.25, ease: 'power3.inOut' },
            0.42,
          )

        const handleSkip = () => {
          timeline.timeScale(5)
        }

        window.addEventListener('huzaif:skip-intro', handleSkip)

        return () => window.removeEventListener('huzaif:skip-intro', handleSkip)
      }, scopeRef)
    },
    { scope: scopeRef },
  )

  return (
    <section
      ref={scopeRef}
      id="top"
      className="hero section-dark relative overflow-hidden bg-ink text-paper"
      aria-labelledby="hero-title"
    >
      <div className="hero-rules" aria-hidden="true">
        <span />
        <span />
        <span />
      </div>

      <div className="hero-inner">
        <div className="hero-top">
          <p data-hero="meta" className="hero-meta">
            Developer / Portfolio
            <br />
            2026
          </p>
        </div>

        <div className="hero-main">
          <h1 id="hero-title" className="hero-title" aria-label="Huzaif">
            {NAME.split('').map((letter, index) => (
              <span key={`${letter}-${index}`} className="hero-letter-mask" aria-hidden="true">
                <span className="hero-letter">{letter}</span>
              </span>
            ))}
          </h1>

          <div className="hero-sub">
            <p className="hero-serif">Curiosity, compiled.</p>
          </div>
        </div>

        <div className="hero-foot">
          <span className="hero-foot-line" aria-hidden="true" />

          <p data-hero="statement" className="hero-statement">
            I work with Python and web design, and I’m{' '}
            <em className="font-serif italic font-normal">currently learning Rust.</em>
          </p>
        </div>
      </div>
    </section>
  )
}
