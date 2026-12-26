import { SectionMarker } from '../components/ui/SectionMarker'
import { useRevealScope } from '../hooks/useRevealScope'

export function About() {
  const scope = useRevealScope<HTMLElement>()

  return (
    <section
      ref={scope}
      id="about"
      className="section-light relative scroll-mt-0 bg-paper text-ink"
      aria-labelledby="about-heading"
    >
      <div className="mx-auto w-full max-w-[1680px] px-5 py-20 sm:px-7 md:px-10 md:py-28 lg:py-36">
        <SectionMarker index="01" label="About" />

        <div className="mt-12 grid gap-x-8 gap-y-10 md:mt-16 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-9">
            <h2
              id="about-heading"
              className="about-heading font-medium text-ink"
              data-reveal
              data-reveal-lines
            >
              <span className="line-mask">
                <span className="line-inner">I’m Huzaif.</span>
              </span>
              <span className="line-mask">
                <span className="line-inner">I build software</span>
              </span>
              <span className="line-mask">
                <span className="line-inner">
                  and design for <em className="font-serif font-normal italic">the web.</em>
                </span>
              </span>
            </h2>
          </div>

          <div className="flex flex-col gap-5 lg:col-span-3 lg:col-start-10 lg:pb-2">
            <p data-reveal className="about-body">
              I work with <strong>Python</strong> and <strong>web design</strong>, and I’m
              currently learning <strong>Rust</strong>.
            </p>
            <p data-reveal className="about-body">
              I enjoy building software, exploring new technologies, and contributing to
              open-source projects.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
