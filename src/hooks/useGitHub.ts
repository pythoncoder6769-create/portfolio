import { useEffect, useState } from 'react'
import { GITHUB_SNAPSHOT } from '../data/fallback'
import { fetchGitHubBundle } from '../lib/github'
import type { GitHubBundle } from '../types'

const CACHE_KEY = 'huzaif:github:v1'
const CACHE_TTL = 10 * 60 * 1000
const REQUEST_TIMEOUT = 9000

interface GitHubState {
  status: 'loading' | 'ready' | 'error'
  data: GitHubBundle | null
  refreshing: boolean
}

interface CachedGitHub {
  savedAt: number
  data: GitHubBundle
}

function readCache(): { data: GitHubBundle; fresh: boolean } | null {
  try {
    const raw = window.sessionStorage.getItem(CACHE_KEY)
    if (!raw) return null

    const parsed = JSON.parse(raw) as Partial<CachedGitHub>
    if (
      !parsed ||
      typeof parsed.savedAt !== 'number' ||
      !parsed.data ||
      !parsed.data.profile ||
      !Array.isArray(parsed.data.repos) ||
      !parsed.data.capsule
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

function writeCache(data: GitHubBundle): void {
  try {
    const payload: CachedGitHub = { savedAt: Date.now(), data }
    window.sessionStorage.setItem(CACHE_KEY, JSON.stringify(payload))
  } catch {
    return
  }
}

function initialState(): GitHubState {
  const cache = readCache()

  if (cache?.fresh) {
    return { status: 'ready', data: cache.data, refreshing: false }
  }

  if (cache) {
    return { status: 'ready', data: cache.data, refreshing: true }
  }

  return { status: 'loading', data: null, refreshing: true }
}

export function useGitHub() {
  const [state, setState] = useState<GitHubState>(initialState)
  const [reloadKey, setReloadKey] = useState(0)

  useEffect(() => {
    const cache = readCache()
    if (reloadKey === 0 && cache?.fresh) return

    const controller = new AbortController()
    let cancelled = false
    const timeout = window.setTimeout(() => controller.abort(), REQUEST_TIMEOUT)

    const load = async () => {
      try {
        const data = await fetchGitHubBundle(controller.signal)
        if (cancelled) return

        writeCache(data)
        setState({ status: 'ready', data, refreshing: false })
      } catch {
        if (cancelled) return

        const cached = readCache()
        if (cached) {
          setState({ status: 'error', data: cached.data, refreshing: false })
        } else {
          setState({ status: 'error', data: null, refreshing: false })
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

  return {
    state,
    display: state.data ?? GITHUB_SNAPSHOT,
  }
}
