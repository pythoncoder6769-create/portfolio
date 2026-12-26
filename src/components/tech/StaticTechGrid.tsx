import { TECH_STACK } from '../../data/tech'

const LOGO_URLS = import.meta.glob('../../assets/tech/*.svg', {
  eager: true,
  query: '?url',
  import: 'default',
}) as Record<string, string>

function logoUrl(id: string): string {
  const file = id === 'tailwind' ? 'tailwindcss' : id
  return LOGO_URLS[`../../assets/tech/${file}.svg`] ?? ''
}

interface StaticTechGridProps {
  hidden?: boolean
  className?: string
}

export function StaticTechGrid({ hidden = false, className }: StaticTechGridProps) {
  return (
    <div
      className={`tech-fallback${className ? ` ${className}` : ''}`}
      aria-hidden={hidden || undefined}
    >
      <ul className="tech-fallback-grid" aria-label="Technologies">
        {TECH_STACK.map((tech) => (
          <li key={tech.id} className="tech-fallback-item">
            <span className="tech-fallback-mark">
              <img
                src={logoUrl(tech.id)}
                alt=""
                width={64}
                height={64}
                loading="lazy"
                decoding="async"
                draggable={false}
              />
            </span>
            <span className="tech-fallback-name">{tech.name}</span>
          </li>
        ))}
      </ul>
    </div>
  )
}
