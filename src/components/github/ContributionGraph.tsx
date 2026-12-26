import { useMemo, useState } from 'react'
import { ArrowUpRight } from 'lucide-react'
import { useContributions } from '../../hooks/useContributions'
import {
  buildContributionWeeks,
  GITHUB_CONTRIBUTIONS_URL,
} from '../../lib/contributions'
import { cn } from '../../lib/utils'
import type { ContributionDay } from '../../types'

const CELL = 10
const GAP = 3
const STEP = CELL + GAP
const LEFT = 28
const TOP = 18
const ROWS = 7

const monthFormatter = new Intl.DateTimeFormat('en-GB', { month: 'short', timeZone: 'UTC' })
const dateFormatter = new Intl.DateTimeFormat('en-GB', {
  day: 'numeric',
  month: 'short',
  year: 'numeric',
  timeZone: 'UTC',
})
const WEEKDAYS = [
  { row: 1, label: 'Mon' },
  { row: 3, label: 'Wed' },
  { row: 5, label: 'Fri' },
]
const LEVELS: Array<ContributionDay['level']> = [0, 1, 2, 3, 4]

function toDate(date: string): Date {
  return new Date(`${date}T00:00:00Z`)
}

function contributionsLabel(total: number): string {
  return `${total} contribution${total === 1 ? '' : 's'}`
}

function ContributionFooter() {
  return (
    <div className="contrib-foot">
      <div className="contrib-legend" aria-hidden="true">
        <span>Less</span>
        <span className="contrib-legend-cells">
          {LEVELS.map((level) => (
            <span key={level} className={cn('contrib-swatch', `contrib-cell--l${level}`)} />
          ))}
        </span>
        <span>More</span>
      </div>

      <a
        href={GITHUB_CONTRIBUTIONS_URL}
        target="_blank"
        rel="noreferrer noopener"
        className="u-link contrib-link"
      >
        View on GitHub
        <ArrowUpRight size={12} strokeWidth={1.6} aria-hidden="true" />
      </a>
    </div>
  )
}

export function ContributionGraph() {
  const { state } = useContributions()
  const [hovered, setHovered] = useState<ContributionDay | null>(null)

  const weeks = useMemo(
    () => (state.data ? buildContributionWeeks(state.data.days) : []),
    [state.data],
  )

  const layout = useMemo(() => {
    const labels: Array<{ x: number; label: string }> = []
    let lastMonth = -1
    let lastLabelWeek = -10

    weeks.forEach((week, weekIndex) => {
      const firstDay = week.days.find((day): day is ContributionDay => day !== null)
      if (!firstDay) return
      const month = toDate(firstDay.date).getUTCMonth()
      if (month !== lastMonth) {
        lastMonth = month
        if (weekIndex - lastLabelWeek >= 3) {
          labels.push({
            x: LEFT + weekIndex * STEP,
            label: monthFormatter.format(toDate(firstDay.date)),
          })
          lastLabelWeek = weekIndex
        }
      }
    })

    return {
      labels,
      width: LEFT + Math.max(weeks.length, 1) * STEP - GAP,
      height: TOP + ROWS * STEP - GAP,
    }
  }, [weeks])

  const data = state.data

  if (state.status === 'loading') {
    return (
      <div className="contrib contrib--loading mt-12 md:mt-16" aria-busy="true" aria-live="polite">
        <span className="sr-only">Loading contribution activity…</span>
        <div className="contrib-head">
          <div>
            <div className="skeleton h-3 w-28" />
            <div className="skeleton mt-3 h-2 w-40" />
          </div>
          <div className="skeleton h-2 w-32" />
        </div>
        <div className="contrib-skeleton" aria-hidden="true">
          {Array.from({ length: 53 }).map((_, column) => (
            <span key={column} />
          ))}
        </div>
        <div className="contrib-foot">
          <div className="skeleton h-2 w-28" />
          <div className="skeleton h-2 w-24" />
        </div>
      </div>
    )
  }

  if (state.status === 'error' || !data) {
    return (
      <div className="contrib contrib--empty mt-12 md:mt-16">
        <div className="contrib-head">
          <div>
            <h3 className="contrib-title">Contributions</h3>
            <p className="contrib-sub">Last 12 months on GitHub</p>
          </div>
        </div>
        <div className="contrib-fallback">
          <p>The contribution calendar is unavailable right now.</p>
          <a
            href={GITHUB_CONTRIBUTIONS_URL}
            target="_blank"
            rel="noreferrer noopener"
            className="u-link contrib-link"
          >
            View contributions on GitHub
            <ArrowUpRight size={12} strokeWidth={1.6} aria-hidden="true" />
          </a>
        </div>
      </div>
    )
  }

  const firstDay = data.days[0]
  const lastDay = data.days[data.days.length - 1]
  const activeDays = data.days.reduce((count, day) => count + (day.count > 0 ? 1 : 0), 0)
  const summary = `Contribution activity from ${dateFormatter.format(toDate(firstDay.date))} to ${dateFormatter.format(toDate(lastDay.date))}: ${contributionsLabel(data.total)} across ${activeDays} active day${activeDays === 1 ? '' : 's'}.`

  return (
    <div className="contrib mt-12 md:mt-16">
      <div className="contrib-head">
        <div>
          <h3 className="contrib-title">Contributions</h3>
          <p className="contrib-sub">Last 12 months on GitHub</p>
        </div>
        <p className="contrib-total" aria-hidden={hovered ? 'true' : undefined}>
          {hovered ? (
            <>
              <span className="contrib-total-date">{dateFormatter.format(toDate(hovered.date))}</span>
              {' — '}
              {contributionsLabel(hovered.count)}
            </>
          ) : (
            contributionsLabel(data.total)
          )}
        </p>
      </div>

      <div className="contrib-scroll">
        <svg
          className="contrib-graph"
          role="img"
          aria-label={summary}
          width={layout.width}
          height={layout.height}
          viewBox={`0 0 ${layout.width} ${layout.height}`}
          onPointerLeave={() => setHovered(null)}
        >
          {layout.labels.map((month) => (
            <text
              key={`${month.label}-${month.x}`}
              className="contrib-month"
              x={month.x}
              y={10}
            >
              {month.label}
            </text>
          ))}

          {WEEKDAYS.map((weekday) => (
            <text
              key={weekday.label}
              className="contrib-weekday"
              x={0}
              y={TOP + weekday.row * STEP + CELL - 1}
            >
              {weekday.label}
            </text>
          ))}

          {weeks.map((week, weekIndex) =>
            week.days.map((day, rowIndex) => {
              if (!day) return null
              return (
                <rect
                  key={day.date}
                  className={cn('contrib-cell', `contrib-cell--l${day.level}`)}
                  x={LEFT + weekIndex * STEP}
                  y={TOP + rowIndex * STEP}
                  width={CELL}
                  height={CELL}
                  rx={2}
                  onPointerEnter={() => setHovered(day)}
                >
                  <title>
                    {dateFormatter.format(toDate(day.date))}: {contributionsLabel(day.count)}
                  </title>
                </rect>
              )
            }),
          )}
        </svg>
      </div>

      <ContributionFooter />
    </div>
  )
}
