import { useEffect, useState } from 'react'
import {
  fetchContributionCalendar,
  isContributionCalendar,
} from '../lib/contributions'
import type { ContributionCalendar } from '../types'

const CACHE_KEY = 'huzaif:contributions:v1'
const CACHE_TTL = 30 * 60 * 1000
const REQUEST_TIMEOUT = 9000

interface CachedContributions {
  savedAt: number
  data: ContributionCalendar
}

interface ContributionsState {
  status: 'loading' | 'ready' | 'error'
  data: ContributionCalendar | null
}

function readCache(): { data: ContributionCalendar; fresh: boolean } | null {
  try {
    const raw = window.sessionStorage.getItem(CACHE_KEY)
    if (!raw) return null

    const parsed = JSON.parse(raw) as Partial<CachedContributions>
    if (
      !parsed ||
      typeof parsed.savedAt !== 'number' ||
      !isContributionCalendar(parsed.data)
    ) {
      return null
    }

    return {
      data: parsed.data,
      fresh: Date.now() - parsed.savedAt < CACHE_TTL,
    }
  } catch {
    return null
  }
}

function writeCache(data: ContributionCalendar): void {
  try {
    const payload: CachedContributions = { savedAt: Date.now(), data }
    window.sessionStorage.setItem(CACHE_KEY, JSON.stringify(payload))
  } catch {
    return
  }
}

function initialState(): ContributionsState {
  const cache = readCache()
  if (cache) return { status: 'ready', data: cache.data }
  return { status: 'loading', data: null }
}

export function useContributions() {
  const [state, setState] = useState<ContributionsState>(initialState)
  const [reloadKey, setReloadKey] = useState(0)

  useEffect(() => {
    const cache = readCache()
    if (reloadKey === 0 && cache?.fresh) return

    const controller = new AbortController()
    let cancelled = false
    const timeout = window.setTimeout(() => controller.abort(), REQUEST_TIMEOUT)

    const load = async () => {
      try {
        const data = await fetchContributionCalendar(controller.signal)
        if (cancelled) return

        writeCache(data)
        setState({ status: 'ready', data })
      } catch {
        if (cancelled) return

        const cached = readCache()
        if (cached) {
          setState({ status: 'ready', data: cached.data })
        } else {
          setState({ status: 'error', data: null })
        }
      } finally {
        window.clearTimeout(timeout)
      }
    }

    void load()

    return () => {
      cancelled = true
      window.clearTimeout(timeout)
      controller.abort()
    }
  }, [reloadKey])

  useEffect(() => {
    if (state.status !== 'error') return
    const handleOnline = () => setReloadKey((key) => key + 1)
    window.addEventListener('online', handleOnline)
    return () => window.removeEventListener('online', handleOnline)
  }, [state.status])

  return { state }
}
