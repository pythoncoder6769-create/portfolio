import { useEffect, useState } from 'react'
import { NAV_ITEMS } from '../../data/content'
import { ScrollTrigger } from '../../lib/gsap'
import { cn } from '../../lib/utils'
import { MobileMenu } from './MobileMenu'

const SECTION_IDS = ['top', 'about', 'work', 'more', 'stack', 'github', 'contact'] as const

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [activeSection, setActiveSection] = useState<string>('top')
  const [scrolled, setScrolled] = useState(false)
  const [hidden, setHidden] = useState(false)

  useEffect(() => {
    const sectionTriggers = SECTION_IDS.map((id) =>
      ScrollTrigger.create({
        trigger: `#${id}`,
        start: 'top 48%',
        end: 'bottom 48%',
        onToggle: (self) => {
          if (self.isActive) setActiveSection(id)
        },
      }),
    )

    const scrolledTrigger = ScrollTrigger.create({
      start: 64,
      end: 'max',
      onToggle: (self) => setScrolled(self.isActive),
    })

    const directionTrigger = ScrollTrigger.create({
      start: 0,
      end: 'max',
      onUpdate: (self) => {
        setHidden(self.scroll() > 220 && self.direction === 1)
      },
    })

    return () => {
      sectionTriggers.forEach((trigger) => trigger.kill())
      scrolledTrigger.kill()
      directionTrigger.kill()
    }
  }, [])

  return (
    <>
      <header
        className={cn('site-header', scrolled && 'is-scrolled', hidden && 'is-hidden')}
        onFocus={() => setHidden(false)}
      >
        <a href="#top" className="site-logo" aria-label="Huzaif — back to top">
          <span>HUZAIF</span>
          <sup>®</sup>
        </a>

        <nav aria-label="Primary" className="site-nav hidden lg:flex">
          {NAV_ITEMS.map((item) => {
            const isActive =
              activeSection === item.id ||
              (item.id === 'work' && activeSection === 'more')

            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                className={cn('nav-link', isActive && 'is-active')}
                aria-current={isActive ? 'location' : undefined}
              >
                <span className="nav-index">{item.index}</span>
                {item.label}
              </a>
            )
          })}
        </nav>

        <button
          type="button"
          className="site-menu-button lg:hidden"
          onClick={() => setMenuOpen(true)}
          aria-haspopup="dialog"
          aria-expanded={menuOpen}
        >
          <span>Menu</span>
          <span className="menu-glyph" aria-hidden="true">
            <i />
            <i />
          </span>
        </button>
      </header>

      <MobileMenu
        open={menuOpen}
        onClose={() => setMenuOpen(false)}
        activeSection={activeSection}
      />
    </>
  )
}
