import { ArrowUpRight } from 'lucide-react'
import { cn } from '../../lib/utils'
import type { Project } from '../../types'
import { ProjectGallery } from './ProjectGallery'

interface ProjectFeatureProps {
  project: Project
  reversed?: boolean
}

export function ProjectFeature({ project, reversed = false }: ProjectFeatureProps) {
  return (
    <article
      className="project-feature border-t border-ink/20 pt-7 md:pt-9"
      aria-labelledby={`${project.id}-title`}
    >
      <header className="grid gap-5 md:grid-cols-12 md:items-end md:gap-6">
        <div className="md:col-span-2">
          <p className="font-mono text-[0.625rem] font-medium tracking-[0.16em] text-ink/50 uppercase">
            ({project.index})
          </p>
          <p className="mt-2 font-mono text-[0.625rem] leading-relaxed tracking-[0.12em] text-ink/65 uppercase">
            {project.meta[0]}
            <br className="hidden sm:block" /> {project.meta.slice(1).join(' · ')}
          </p>
        </div>

        <div className="min-w-0 md:col-span-7">
          <h3
            id={`${project.id}-title`}
            className="project-feature-title font-medium tracking-[-0.055em]"
          >
            {project.name}
          </h3>
        </div>

        <div className="md:col-span-3 md:justify-self-end">
          <a
            href={project.repoUrl}
            target="_blank"
            rel="noreferrer noopener"
            className="cta cta--ink"
          >
            View repository
            <ArrowUpRight size={15} strokeWidth={1.6} aria-hidden="true" />
          </a>
        </div>
      </header>

      <div className="mt-9 grid gap-9 md:mt-12 lg:grid-cols-12 lg:gap-10">
        <div
          className={cn(
            'project-feature-copy flex flex-col lg:col-span-5',
            reversed ? 'lg:order-2 lg:col-start-8' : 'lg:order-1',
          )}
        >
          <p
            data-reveal
            className="font-serif text-[clamp(1.65rem,2.3vw,2.25rem)] leading-[1.08] tracking-[-0.01em] text-ink italic"
          >
            {project.tagline}
          </p>

          <p
            data-reveal
            className="mt-4 text-[1.02rem] leading-[1.62] text-ink/75 md:text-[1.08rem]"
          >
            {project.description}
          </p>

          <ul
            data-reveal
            className="mt-7 space-y-3.5 border-t border-ink/15 pt-6"
            aria-label={`${project.name} highlights`}
          >
            {project.bullets.map((bullet, index) => (
              <li key={bullet} className="flex gap-4 text-[0.95rem] leading-[1.5] text-ink/85">
                <span className="mt-0.5 shrink-0 font-mono text-[0.5625rem] font-medium tracking-[0.12em] text-ink/45">
                  {String(index + 1).padStart(2, '0')}
                </span>
                <span>{bullet}</span>
              </li>
            ))}
          </ul>

          <div
            data-reveal
            className="mt-7 flex flex-wrap items-center gap-x-3 gap-y-2 border-t border-ink/15 pt-5 font-mono text-[0.625rem] font-medium tracking-[0.12em] text-ink/75 uppercase"
          >
            <span className="text-ink/45">Built with</span>
            <span>{project.stack.join(' / ')}</span>
          </div>
        </div>

        <div
          data-reveal
          className={cn(
            'min-w-0 lg:col-span-7',
            reversed ? 'lg:order-1 lg:col-start-1 lg:row-start-1' : 'lg:order-2',
          )}
        >
          <ProjectGallery project={project} />
        </div>
      </div>
    </article>
  )
}
