import { ProjectFeature } from '../components/projects/ProjectFeature'
import { SectionMarker } from '../components/ui/SectionMarker'
import { PROJECTS } from '../data/content'
import { useRevealScope } from '../hooks/useRevealScope'

export function OtherProjects() {
  const scope = useRevealScope<HTMLElement>()

  return (
    <section
      ref={scope}
      id="more"
      className="section-light relative bg-paper text-ink"
      aria-labelledby="more-heading"
    >
      <div className="mx-auto w-full max-w-[1680px] px-5 py-20 sm:px-7 md:px-10 md:py-28 lg:py-36">
        <SectionMarker index="02" label="More projects" />

        <div className="mt-12 grid items-end gap-7 md:mt-16 lg:grid-cols-12 lg:gap-8">
          <h2
            id="more-heading"
            data-reveal
            data-reveal-lines
            className="text-[clamp(2.6rem,7.4vw,7.6rem)] leading-[0.9] font-medium tracking-[-0.055em] lg:col-span-8"
          >
            <span className="line-mask">
              <span className="line-inner">More from</span>
            </span>
            <span className="line-mask">
              <span className="line-inner">
                the <em className="font-serif font-normal italic">index.</em>
              </span>
            </span>
          </h2>

          <p
            data-reveal
            className="max-w-md text-[1.02rem] leading-[1.6] text-ink/65 lg:col-span-4 lg:justify-self-end lg:pb-2"
          >
            Two more repositories — a terminal streaming suite and a computer-vision
            experiment.
          </p>
        </div>

        <div className="mt-16 md:mt-24">
          {PROJECTS.map((project, index) => (
            <ProjectFeature key={project.id} project={project} reversed={index % 2 === 1} />
          ))}
        </div>
      </div>
    </section>
  )
}
