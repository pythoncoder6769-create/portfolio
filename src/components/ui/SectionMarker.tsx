import { cn } from '../../lib/utils'

interface SectionMarkerProps {
  index: string
  label: string
  meta?: string
  className?: string
}

export function SectionMarker({ index, label, meta, className }: SectionMarkerProps) {
  return (
    <div className={cn('section-marker', className)}>
      <span>
        ({index}) — {label}
      </span>
      {meta ? <span className="text-right opacity-60">{meta}</span> : null}
    </div>
  )
}
