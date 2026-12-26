import type { ContributionCalendar, ContributionDay } from '../types'

const GITHUB_USERNAME = 'pythoncoder6769-create'
const CONTRIBUTIONS_API = `https://github-contributions-api.jogruber.de/v4/${GITHUB_USERNAME}?y=last`
export const GITHUB_CONTRIBUTIONS_URL = `https://github.com/${GITHUB_USERNAME}`

interface RawContributionDay {
  date: unknown
  count: unknown
  level: unknown
}

interface RawContributionResponse {
  total?: Record<string, unknown>
  contributions?: unknown
}

const DATE_PATTERN = /^\d{4}-\d{2}-\d{2}$/
const DAY_MS = 24 * 60 * 60 * 1000
const MIN_DAYS = 350
const MAX_DAYS = 380

function isContributionLevel(value: unknown): value is ContributionDay['level'] {
  return typeof value === 'number' && Number.isInteger(value) && value >= 0 && value <= 4
}

function isContributionCount(value: unknown): value is number {
  return typeof value === 'number' && Number.isInteger(value) && value >= 0
}

function parseDay(date: string): number {
  return Date.parse(`${date}T00:00:00Z`)
}

export function isContributionCalendar(value: unknown): value is ContributionCalendar {
  if (!value || typeof value !== 'object') return false

  const calendar = value as Partial<ContributionCalendar>
  if (
    typeof calendar.fetchedAt !== 'number' ||
    !Number.isFinite(calendar.fetchedAt) ||
    typeof calendar.total !== 'number' ||
    !Number.isInteger(calendar.total) ||
    calendar.total < 0 ||
    !Array.isArray(calendar.days) ||
    calendar.days.length < MIN_DAYS ||
    calendar.days.length > MAX_DAYS
  ) {
    return false
  }

  let previousTime = 0
  for (const day of calendar.days) {
    if (!day || typeof day !== 'object') return false
    const candidate = day as Partial<ContributionDay>
    if (typeof candidate.date !== 'string' || !DATE_PATTERN.test(candidate.date)) return false
    const time = parseDay(candidate.date)
    if (!Number.isFinite(time)) return false
    if (previousTime && time - previousTime !== DAY_MS) return false
    previousTime = time
    if (!isContributionCount(candidate.count)) return false
    if (!isContributionLevel(candidate.level)) return false
  }

  return true
}

function normalizeContributionCalendar(payload: unknown): ContributionCalendar | null {
  if (!payload || typeof payload !== 'object') return null

  const raw = payload as RawContributionResponse
  if (!Array.isArray(raw.contributions)) return null

  const days: ContributionDay[] = []
  let previousTime = 0

  for (const item of raw.contributions as RawContributionDay[]) {
    if (!item || typeof item !== 'object') return null
    if (typeof item.date !== 'string' || !DATE_PATTERN.test(item.date)) return null
    const time = parseDay(item.date)
    if (!Number.isFinite(time)) return null
    if (previousTime && time - previousTime !== DAY_MS) return null
    previousTime = time

    if (!isContributionCount(item.count) || !isContributionLevel(item.level)) return null

    days.push({ date: item.date, count: item.count, level: item.level })
  }

  if (days.length < MIN_DAYS || days.length > MAX_DAYS) return null

  const total = days.reduce((sum, day) => sum + day.count, 0)
  const reported = raw.total?.lastYear
  if (reported !== undefined && (!isContributionCount(reported) || reported !== total)) {
    return null
  }

  return { total, days, fetchedAt: Date.now() }
}

export async function fetchContributionCalendar(
  signal?: AbortSignal,
): Promise<ContributionCalendar> {
  const response = await fetch(CONTRIBUTIONS_API, {
    headers: { Accept: 'application/json' },
    signal,
  })

  if (!response.ok) {
    throw new Error(`Contribution request failed with ${response.status}`)
  }

  const payload: unknown = await response.json()
  const calendar = normalizeContributionCalendar(payload)
  if (!calendar) {
    throw new Error('Contribution response was not in the expected format')
  }

  return calendar
}

interface ContributionWeek {
  days: Array<ContributionDay | null>
}

export function buildContributionWeeks(days: ContributionDay[]): ContributionWeek[] {
  if (!days.length) return []

  const first = new Date(`${days[0].date}T00:00:00Z`)
  let row = first.getUTCDay()
  const weeks: ContributionWeek[] = []
  let current: Array<ContributionDay | null> = Array<ContributionDay | null>(7).fill(null)

  for (const day of days) {
    current[row] = day
    row += 1
    if (row === 7) {
      weeks.push({ days: current })
      current = Array<ContributionDay | null>(7).fill(null)
      row = 0
    }
  }

  if (row > 0) weeks.push({ days: current })
  return weeks
}
