import { useRef, useState } from 'react'
import { gsap, prefersReducedMotion, useGSAP } from '../../lib/gsap'
import { cn } from '../../lib/utils'
import type { Project } from '../../types'

interface ProjectGalleryProps {
  project: Project
}

export function ProjectGallery({ project }: ProjectGalleryProps) {
  const [active, setActive] = useState(0)
  const frameRef = useRef<HTMLElement>(null)
  const total = project.screenshots.length

  useGSAP(
    () => {
      const frame = frameRef.current
      if (!frame) return

      const reduced = prefersReducedMotion()
      const images = gsap.utils.toArray<HTMLElement>('.gallery-image', frame)

      images.forEach((image, index) => {
        if (index === active) {
          gsap.fromTo(
            image,
            { autoAlpha: 0, scale: 1.035, clipPath: 'inset(0% 0% 0% 100%)' },
            {
              autoAlpha: 1,
              scale: 1,
              clipPath: 'inset(0% 0% 0% 0%)',
              duration: reduced ? 0 : 0.8,
              ease: 'power3.inOut',
              overwrite: 'auto',
            },
          )
        } else {
          gsap.to(image, {
            autoAlpha: 0,
            duration: reduced ? 0 : 0.4,
            ease: 'power2.out',
            overwrite: 'auto',
          })
        }
      })
    },
    { dependencies: [active], scope: frameRef },
  )

  return (
    <figure
      ref={frameRef}
      className={cn(
        'frame project-gallery',
        project.galleryTone === 'paper' && 'project-gallery--paper',
      )}
    >
      <div className="frame-bar">
        <span>
          {project.name} / <span className="normal-case tracking-[0.08em]">Preview</span>
        </span>
        <span>
          {String(active + 1).padStart(2, '0')}{' '}
          <span className="opacity-45">/ {String(total).padStart(2, '0')}</span>
        </span>
      </div>

      <div
        className={cn(
          'gallery-stage',
          project.galleryTone === 'paper' ? 'gallery-stage--paper' : 'gallery-stage--ink',
        )}
      >
        {project.screenshots.map((screenshot, index) => (
          <img
            key={screenshot.src}
            src={screenshot.src}
            alt={index === active ? screenshot.alt : ''}
            aria-hidden={index !== active}
            width={screenshot.width}
            height={screenshot.height}
            loading="lazy"
            decoding="async"
            draggable={false}
            className={cn('gallery-image', `gallery-image--${project.galleryTone}`)}
          />
        ))}
      </div>

      <figcaption className="gallery-footer">
        <div
          className="gallery-tabs"
          role="group"
          aria-label={`Choose a ${project.name} screenshot`}
        >
          {project.screenshots.map((screenshot, index) => (
            <button
              key={screenshot.src}
              type="button"
              className={cn('gallery-tab', index === active && 'is-active')}
              aria-pressed={index === active}
              onClick={() => setActive(index)}
            >
              <span className="gallery-tab-index">
                {String(index + 1).padStart(2, '0')}
              </span>
              {screenshot.label}
            </button>
          ))}
        </div>
        <span className="gallery-source">Screenshots</span>
      </figcaption>
    </figure>
  )
}
