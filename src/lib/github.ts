import type { GitHubBundle, GitHubProfile, GitHubRepo } from '../types'

const API_ROOT = 'https://api.github.com'
const USERNAME = 'pythoncoder6769-create'
const FEATURED_OWNER = 'getcapsule'
const FEATURED_REPO = 'reimagined'
const PRIORITY = ['every-cli', 'hCaptcha_model']

async function getJson<T>(url: string, signal?: AbortSignal): Promise<T> {
  const response = await fetch(url, {
    headers: {
      Accept: 'application/vnd.github+json',
      'X-GitHub-Api-Version': '2022-11-28',
    },
    signal,
  })

  if (!response.ok) {
    throw new Error(`GitHub responded with ${response.status}`)
  }

  return (await response.json()) as T
}

function sortRepos(repos: GitHubRepo[]): GitHubRepo[] {
  return [...repos].sort((a, b) => {
    const priorityA = PRIORITY.indexOf(a.name)
    const priorityB = PRIORITY.indexOf(b.name)

    if (priorityA !== priorityB) {
      if (priorityA === -1) return 1
      if (priorityB === -1) return -1
      return priorityA - priorityB
    }

    const descriptionDelta = Number(Boolean(b.description)) - Number(Boolean(a.description))
    if (descriptionDelta !== 0) return descriptionDelta

    const forkDelta = Number(a.fork) - Number(b.fork)
    if (forkDelta !== 0) return forkDelta

    const starsDelta = b.stargazers_count - a.stargazers_count
    if (starsDelta !== 0) return starsDelta

    return Date.parse(b.updated_at) - Date.parse(a.updated_at)
  })
}

export async function fetchGitHubBundle(signal?: AbortSignal): Promise<GitHubBundle> {
  const [profile, repos, capsule] = await Promise.all([
    getJson<GitHubProfile>(`${API_ROOT}/users/${USERNAME}`, signal),
    getJson<GitHubRepo[]>(
      `${API_ROOT}/users/${USERNAME}/repos?per_page=100&sort=updated&type=owner`,
      signal,
    ),
    getJson<GitHubRepo>(
      `${API_ROOT}/repos/${FEATURED_OWNER}/${FEATURED_REPO}`,
      signal,
    ),
  ])

  return {
    profile,
    repos: sortRepos(repos),
    capsule,
    fetchedAt: Date.now(),
  }
}

export function summarizeRepos(repos: GitHubRepo[]) {
  const original = repos.filter((repo) => !repo.fork)

  return {
    total: repos.length,
    stars: original.reduce((sum, repo) => sum + repo.stargazers_count, 0),
    forks: repos.reduce((sum, repo) => sum + repo.forks_count, 0),
  }
}
