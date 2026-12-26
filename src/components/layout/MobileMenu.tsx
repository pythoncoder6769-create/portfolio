import { useEffect, useRef, type MouseEvent } from 'react'
import { ArrowUpRight, X } from 'lucide-react'
import { GITHUB_URL, NAV_ITEMS } from '../../data/content'
import { gsap, prefersReducedMotion, useGSAP } from '../../lib/gsap'
import { getLenis, scrollToTarget } from '../../lib/lenis'
import { cn } from '../../lib/utils'

interface MobileMenuProps {
  open: boolean
  onClose: () => void
  activeSection: string
}

export function MobileMenu({ open, onClose, activeSection }: MobileMenuProps) {
  const dialogRef = useRef<HTMLDialogElement>(null)
  const panelRef = useRef<HTMLDivElement>(null)
  const closeRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return

    if (!open) return

    const root = document.documentElement
    const previousOverflow = root.style.overflow
    const lenis = getLenis()

    lenis?.stop()
    root.style.overflow = 'hidden'

    if (!dialog.open) dialog.showModal()
    const focusTimer = window.setTimeout(() => closeRef.current?.focus(), 60)

    return () => {
      window.clearTimeout(focusTimer)
      root.style.overflow = previousOverflow
      lenis?.start()
      if (dialog.open) dialog.close()
    }
  }, [open])

  useGSAP(
    () => {
      if (!open || !panelRef.current || prefersReducedMotion()) return

      const timeline = gsap.timeline({
        defaults: { ease: 'power4.out' },
      })

      timeline
        .fromTo(panelRef.current, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.25 })
        .from(
          '.mobile-link-inner',
          { yPercent: 115, duration: 0.85, stagger: 0.065 },
          0.08,
        )
        .from(
          '.mobile-menu-meta',
          { autoAlpha: 0, y: 18, duration: 0.55, stagger: 0.06 },
          '-=0.45',
        )
    },
    { dependencies: [open], scope: dialogRef },
  )

  const handleNavigate = (hash: string) => {
    onClose()
    window.setTimeout(() => {
      scrollToTarget(hash)
      window.history.replaceState(null, '', hash)
    }, 70)
  }

  const handleAnchor = (event: MouseEvent<HTMLAnchorElement>, hash: string) => {
    event.preventDefault()
    event.stopPropagation()
    handleNavigate(hash)
  }

  return (
    <dialog
      ref={dialogRef}
      className="mobile-menu lg:hidden"
      aria-label="Site navigation"
      onCancel={(event) => {
        event.preventDefault()
        onClose()
      }}
      onClick={(event) => {
        if (event.target === dialogRef.current) onClose()
      }}
    >
      <div ref={panelRef} className="mobile-menu-panel">
        <div className="flex items-center justify-between border-b border-ink/15 px-5 py-4">
          <a
            href="#top"
            className="font-sans text-[0.95rem] font-bold tracking-[-0.04em]"
            onClick={(event) => handleAnchor(event, '#top')}
          >
            HUZAIF<sup className="ml-0.5 font-mono text-[0.5rem] font-medium">®</sup>
          </a>
          <button
            ref={closeRef}
            type="button"
            onClick={onClose}
            className="inline-flex items-center gap-2 font-mono text-[0.625rem] font-medium tracking-[0.14em] uppercase"
            aria-label="Close menu"
          >
            Close <X size={15} strokeWidth={1.5} aria-hidden="true" />
          </button>
        </div>

        <nav aria-label="Mobile" className="flex flex-1 flex-col justify-center px-5 py-8">
          <ul>
            {NAV_ITEMS.map((item) => {
              const isActive =
                activeSection === item.id ||
                (item.id === 'work' && activeSection === 'more')

              return (
                <li key={item.id} className="overflow-hidden border-b border-ink/12">
                  <a
                    href={`#${item.id}`}
                    onClick={(event) => handleAnchor(event, `#${item.id}`)}
                    className={cn(
                      'mobile-link flex items-baseline gap-3 py-3.5',
                      isActive && 'italic',
                    )}
                  >
                    <span className="font-mono text-[0.625rem] font-medium tracking-[0.14em] text-ink/45">
                      {item.index}
                    </span>
                    <span className="mobile-link-inner font-sans text-[clamp(2.5rem,12vw,4.25rem)] leading-[0.95] font-medium tracking-[-0.055em]">
                      {item.label}
                    </span>
                  </a>
                </li>
              )
            })}
          </ul>
        </nav>

        <div className="mobile-menu-meta border-t border-ink/15 px-5 py-5">
          <div className="flex items-end justify-between gap-4">
            <div>
              <p className="font-mono text-[0.5625rem] tracking-[0.16em] text-ink/50 uppercase">
                Find me on
              </p>
              <a
                href={GITHUB_URL}
                target="_blank"
                rel="noreferrer noopener"
                className="u-link mt-2 text-[0.6875rem]"
              >
                GitHub <ArrowUpRight size={13} strokeWidth={1.5} aria-hidden="true" />
              </a>
            </div>
            <p className="text-right font-mono text-[0.5625rem] leading-relaxed tracking-[0.12em] text-ink/50 uppercase">
              Python · Web design
              <br />
              Learning Rust
            </p>
          </div>
        </div>
      </div>
    </dialog>
  )
}
