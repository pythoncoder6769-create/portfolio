import { useCallback, useEffect, useRef } from 'react'
import { gsap, useGSAP } from '../../lib/gsap'
import { rememberIntro } from '../../lib/intro'

interface PreludeProps {
  onDone: () => void
}

export function Prelude({ onDone }: PreludeProps) {
  const rootRef = useRef<HTMLDivElement>(null)
  const skipRef = useRef<HTMLButtonElement>(null)
  const timelineRef = useRef<gsap.core.Timeline | null>(null)
  const skippedRef = useRef(false)

  useGSAP(
    () => {
      const root = rootRef.current
      if (!root) return

      const q = gsap.utils.selector(root)
      const timeline = gsap.timeline({
        defaults: { ease: 'power3.out' },
        onComplete: () => {
          rememberIntro()
          onDone()
        },
      })

      timelineRef.current = timeline

      gsap.set(q('.prelude-letter'), { yPercent: 112 })
      gsap.set(root, { clipPath: 'inset(0% 0% 0% 0%)' })

      timeline
        .to(
          q('.prelude-letter'),
          { yPercent: 0, duration: 0.85, ease: 'power4.out', stagger: 0.045 },
          0.05,
        )
        .from(q('.prelude-top-meta'), { autoAlpha: 0, y: -10, duration: 0.45 }, 0.08)
        .from(
          q('.prelude-bottom-item:not(.prelude-skip)'),
          { autoAlpha: 0, y: 12, duration: 0.45, stagger: 0.06 },
          0.32,
        )
        .fromTo(
          q('.prelude-progress-fill'),
          { scaleX: 0 },
          { scaleX: 1, duration: 0.95, ease: 'power2.inOut' },
          0.08,
        )
        .to(
          q('.prelude-letter'),
          { yPercent: -112, duration: 0.55, ease: 'power4.inOut', stagger: 0.022 },
          1.0,
        )
        .to(q('.prelude-inner'), { yPercent: -7, duration: 0.6, ease: 'power4.inOut' }, 1.0)
        .to(
          root,
          { clipPath: 'inset(0% 0% 100% 0%)', duration: 0.6, ease: 'power4.inOut' },
          1.08,
        )
    },
    { scope: rootRef },
  )

  const finishEarly = useCallback(() => {
    if (skippedRef.current) return
    skippedRef.current = true

    window.dispatchEvent(new Event('huzaif:skip-intro'))

    const timeline = timelineRef.current
    if (!timeline) {
      rememberIntro()
      onDone()
      return
    }

    timeline.timeScale(6)
  }, [onDone])

  useEffect(() => {
    skipRef.current?.focus()

    const handleKeyDown = (event: globalThis.KeyboardEvent) => {
      if (event.key !== 'Escape') return
      event.preventDefault()
      finishEarly()
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [finishEarly])

  return (
    <div
      ref={rootRef}
      className="prelude"
      role="dialog"
      aria-modal="true"
      aria-label="Introduction"
    >
      <div className="prelude-inner">
        <div className="prelude-top">
          <p className="prelude-top-meta">Huzaif — Portfolio</p>
          <p className="prelude-top-meta">Index / 2026</p>
        </div>

        <div className="prelude-center">
          <div className="prelude-name" aria-hidden="true">
            {'HUZAIF'.split('').map((letter, index) => (
              <span key={`${letter}-${index}`} className="prelude-letter-mask">
                <span className="prelude-letter">{letter}</span>
              </span>
            ))}
          </div>
          <p className="prelude-serif">Curiosity, compiled.</p>
        </div>

        <div className="prelude-bottom">
          <p className="prelude-bottom-item prelude-bottom-copy">
            Python · Web design · Learning Rust
          </p>
          <div className="prelude-progress" aria-hidden="true">
            <span className="prelude-progress-fill" />
          </div>
          <button
            ref={skipRef}
            type="button"
            className="prelude-skip prelude-bottom-item"
            onClick={finishEarly}
          >
            Skip intro <span aria-hidden="true">↗</span>
          </button>
        </div>
      </div>
    </div>
  )
}
