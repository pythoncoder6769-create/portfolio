import { useCallback, useEffect, useRef, useState } from 'react'
import { ArrowUp, ArrowUpRight, Check, Copy } from 'lucide-react'
import { BrandIcon } from '../components/ui/BrandIcon'
import { SectionMarker } from '../components/ui/SectionMarker'
import { SOCIAL_LINKS } from '../data/content'
import { useRevealScope } from '../hooks/useRevealScope'
import { gsap, useGSAP } from '../lib/gsap'
import { cn } from '../lib/utils'

const YEAR = new Date().getFullYear()
const DISCORD_HANDLE = 'hsw.jss'

type CopyState = 'idle' | 'copied' | 'failed'

async function copyText(value: string): Promise<void> {
  if (navigator.clipboard?.writeText) {
    await navigator.clipboard.writeText(value)
    return
  }

  const field = document.createElement('textarea')
  field.value = value
  field.setAttribute('readonly', '')
  field.style.position = 'fixed'
  field.style.opacity = '0'
  document.body.appendChild(field)
  field.select()
  const succeeded = document.execCommand('copy')
  field.remove()
  if (!succeeded) throw new Error('Copy command was rejected')
}

export function Contact() {
  const scope = useRevealScope<HTMLElement>()
  const ghostRef = useRef<HTMLDivElement>(null)
  const [copyState, setCopyState] = useState<CopyState>('idle')
  const resetTimer = useRef<number | null>(null)

  useGSAP(
    () => {
      const section = scope.current
      const ghost = ghostRef.current
      if (!section || !ghost) return

      const mm = gsap.matchMedia()

      mm.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.fromTo(
          ghost,
          { xPercent: -2.5 },
          {
            xPercent: 2.5,
            ease: 'none',
            scrollTrigger: {
              trigger: section,
              start: 'top bottom',
              end: 'bottom bottom',
              scrub: true,
            },
          },
        )
      })
    },
    { scope },
  )

  useEffect(
    () => () => {
      if (resetTimer.current) window.clearTimeout(resetTimer.current)
    },
    [],
  )

  const handleCopy = useCallback(async () => {
    if (resetTimer.current) window.clearTimeout(resetTimer.current)

    try {
      await copyText(DISCORD_HANDLE)
      setCopyState('copied')
    } catch {
      setCopyState('failed')
    }

    resetTimer.current = window.setTimeout(() => setCopyState('idle'), 2200)
  }, [])

  const copyLabel =
    copyState === 'copied' ? 'Copied' : copyState === 'failed' ? 'Copy failed' : 'Copy'

  return (
    <section
      ref={scope}
      id="contact"
      className="contact section-dark relative overflow-hidden bg-ink text-paper"
      aria-labelledby="contact-heading"
    >
      <div ref={ghostRef} className="contact-ghost" aria-hidden="true">
        HUZAIF
      </div>

      <div className="relative z-10 mx-auto w-full max-w-[1680px] px-5 pt-20 pb-16 sm:px-7 md:px-10 md:pt-28 md:pb-20 lg:pt-36">
        <SectionMarker index="05" label="Contact" />

        <div className="mt-14 md:mt-20 lg:mt-24">
          <h2
            id="contact-heading"
            data-reveal
            data-reveal-lines
            className="contact-title font-medium"
          >
            <span className="line-mask">
              <span className="line-inner">SAY</span>
            </span>
            <span className="line-mask">
              <span className="line-inner">
                <em className="font-serif font-normal italic">HELLO.</em>
              </span>
            </span>
          </h2>

          <div
            data-reveal
            className="mt-10 max-w-lg space-y-4 text-[1.05rem] leading-[1.6] text-paper/70 md:mt-12"
          >
            <p>
              Have a project you want built? I take on paid freelance work — send the scope,
              timeline and budget on Discord.
            </p>
            <p>You can also find me on GitHub and Instagram.</p>
          </div>

          <ul
            className="social-list mt-12 border-t border-paper/20 md:mt-16"
            aria-label="Social links"
          >
            {SOCIAL_LINKS.map((link) => {
              const isDiscord = link.id === 'discord'

              return (
                <li
                  key={link.id}
                  data-reveal
                  className={cn('social-row', isDiscord && 'social-row--with-copy')}
                >
                  <a
                    href={link.href}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="social-link"
                    aria-label={`${link.label} — ${link.handle} (opens in a new tab)`}
                  >
                    <span className="social-index" aria-hidden="true">
                      {link.index}
                    </span>
                    <span className="social-icon" aria-hidden="true">
                      <BrandIcon name={link.id} size={22} />
                    </span>
                    <span className="social-label">{link.label}</span>
                    <span className="social-handle">
                      {link.avatarSrc ? (
                        <img
                          src={link.avatarSrc}
                          alt=""
                          width={28}
                          height={28}
                          className="social-avatar"
                          loading="lazy"
                          decoding="async"
                          referrerPolicy="no-referrer"
                          onError={(event) => {
                            event.currentTarget.style.display = 'none'
                          }}
                        />
                      ) : null}
                      <span className="social-handle-text">{link.handle}</span>
                    </span>
                    <span className="social-arrow" aria-hidden="true">
                      <ArrowUpRight size={18} strokeWidth={1.5} />
                    </span>
                  </a>

                  {isDiscord ? (
                    <button
                      type="button"
                      className={cn('social-copy', copyState !== 'idle' && 'is-active')}
                      onClick={handleCopy}
                      aria-label={
                        copyState === 'copied'
                          ? 'Discord username copied'
                          : `Copy Discord username ${DISCORD_HANDLE}`
                      }
                    >
                      {copyState === 'copied' ? (
                        <Check size={13} strokeWidth={1.8} aria-hidden="true" />
                      ) : (
                        <Copy size={13} strokeWidth={1.6} aria-hidden="true" />
                      )}
                      <span>{copyLabel}</span>
                    </button>
                  ) : null}
                </li>
              )
            })}
          </ul>

          <p className="sr-only" role="status" aria-live="polite">
            {copyState === 'copied'
              ? `Discord username ${DISCORD_HANDLE} copied to clipboard.`
              : copyState === 'failed'
                ? 'Could not copy the Discord username.'
                : ''}
          </p>
        </div>
      </div>

      <footer className="relative z-10 border-t border-paper/15">
        <div className="mx-auto flex w-full max-w-[1680px] items-center justify-between gap-4 px-5 py-6 sm:px-7 md:px-10">
          <a
            href="#top"
            className="text-[1.15rem] leading-none font-bold tracking-[-0.05em]"
            aria-label="Huzaif — back to top"
          >
            HUZAIF
            <sup className="ml-0.5 font-mono text-[0.5rem] font-medium">®</sup>
          </a>

          <p className="font-mono text-[0.5625rem] tracking-[0.14em] text-paper/45 uppercase">
            © {YEAR} Huzaif
          </p>

          <a href="#top" className="contact-top group">
            <span className="contact-top-label">Back to top</span>
            <span className="contact-top-circle" aria-hidden="true">
              <ArrowUp size={15} strokeWidth={1.5} />
            </span>
          </a>
        </div>
      </footer>
    </section>
  )
}
