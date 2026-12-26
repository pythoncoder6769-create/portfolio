import { useRef } from 'react'
import { ArrowUpRight, GitFork, Star } from 'lucide-react'
import { gsap, useGSAP } from '../../lib/gsap'
import { cn } from '../../lib/utils'
import type { GitHubProfile, GitHubRepo } from '../../types'

const dateFormatter = new Intl.DateTimeFormat('en-GB', {
  day: '2-digit',
  month: 'short',
  year: 'numeric',
})

interface StatsSummary {
  total: number
  stars: number
  forks: number
}

interface GitHubStatsProps {
  profile: GitHubProfile
  summary: StatsSummary
}

export function GitHubStats({ profile, summary }: GitHubStatsProps) {
  const stats = [
    { label: 'Public repositories', value: profile.public_repos },
    { label: 'Followers', value: profile.followers },
    {
      label: 'Stars',
      value: summary.stars,
      hint: 'Stars across non-fork repositories',
    },
    { label: 'Forks', value: summary.forks },
  ]

  return (
    <dl className="github-stats mt-12 grid grid-cols-2 gap-px border-y border-ink/15 bg-ink/15 md:mt-16 md:grid-cols-4">
      {stats.map((stat) => (
        <div key={stat.label} className="bg-paper px-3 py-6 sm:px-5 md:px-7 md:py-8" title={stat.hint}>
          <dd className="text-[clamp(2.5rem,4.4vw,4.5rem)] leading-none font-medium tracking-[-0.055em] tabular-nums">
            {stat.value}
          </dd>
          <dt className="mt-3 font-mono text-[0.5625rem] font-medium tracking-[0.15em] text-ink/55 uppercase">
            {stat.label}
          </dt>
        </div>
      ))}
    </dl>
  )
}

interface RepoIndexProps {
  profile: GitHubProfile
  repos: GitHubRepo[]
  pinnedFullName: string
}

export function RepoIndex({ profile, repos, pinnedFullName }: RepoIndexProps) {
  const listRef = useRef<HTMLDivElement>(null)

  useGSAP(
    () => {
      const list = listRef.current
      if (!list) return

      const mm = gsap.matchMedia()

      mm.add('(prefers-reduced-motion: no-preference)', () => {
        const rows = gsap.utils.toArray<HTMLElement>('.repo-row', list)
        gsap.from(rows, {
          y: 22,
          opacity: 0,
          duration: 0.7,
          stagger: 0.06,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: list,
            start: 'top 84%',
            once: true,
          },
        })
      })
    },
    { scope: listRef },
  )

  return (
    <div ref={listRef} className="mt-14 md:mt-20">
      <div className="flex flex-wrap items-end justify-between gap-4 border-b border-ink/20 pb-4 md:items-center">
        <div className="flex items-center gap-3">
          {profile.avatar_url ? (
            <img
              src={profile.avatar_url}
              alt=""
              width={36}
              height={36}
              className="size-9 rounded-full border border-ink/15 object-cover grayscale"
              loading="lazy"
              decoding="async"
              referrerPolicy="no-referrer"
              onError={(event) => {
                event.currentTarget.style.visibility = 'hidden'
              }}
            />
          ) : null}
          <div>
            <h3 className="font-mono text-[0.625rem] font-medium tracking-[0.16em] uppercase">
              Repositories
            </h3>
            <p className="mt-1 font-mono text-[0.5625rem] tracking-[0.12em] text-ink/50 uppercase">
              @{profile.login} · {repos.length}
            </p>
          </div>
        </div>

        <a
          href={profile.html_url}
          target="_blank"
          rel="noreferrer noopener"
          className="u-link font-mono text-[0.5625rem] tracking-[0.12em] text-ink/70 uppercase"
        >
          Follow on GitHub
          <ArrowUpRight size={12} strokeWidth={1.6} aria-hidden="true" />
        </a>
      </div>

      <div role="list" aria-label="GitHub repositories">
        {repos.map((repo, index) => {
          const isPinned = repo.full_name === pinnedFullName

          return (
            <a
              key={repo.full_name}
              role="listitem"
              href={repo.html_url}
              target="_blank"
              rel="noreferrer noopener"
              className={cn('repo-row', isPinned && 'repo-row--pinned')}
              aria-label={`${repo.full_name}: ${repo.description ?? 'No description provided'}. Opens on GitHub.`}
            >
              <span className="repo-row-index" aria-hidden="true">
                {String(index + 1).padStart(2, '0')}
              </span>

              <span className="repo-row-name">
                <span className="repo-owner">{repo.owner.login} /</span>
                <span className="repo-name-line">
                  <span className="repo-name">{repo.name}</span>
                  {isPinned ? <span className="repo-badge">Contributor</span> : null}
                  {repo.fork ? <span className="repo-badge">Fork</span> : null}
                </span>
              </span>

              <span className="repo-row-desc">
                {repo.description ? (
                  repo.description
                ) : (
                  <em className="text-ink/45">No description provided.</em>
                )}
              </span>

              <span className="repo-row-meta">
                <span className="repo-meta-item repo-lang" title="Primary language">
                  <span className="repo-lang-dot" aria-hidden="true" />
                  {repo.language ?? '—'}
                </span>
                <span className="repo-meta-item" title={`${repo.stargazers_count} stars`}>
                  <Star size={11} strokeWidth={1.5} aria-hidden="true" />
                  {repo.stargazers_count}
                  <span className="sr-only"> stars</span>
                </span>
                <span className="repo-meta-item" title={`${repo.forks_count} forks`}>
                  <GitFork size={11} strokeWidth={1.5} aria-hidden="true" />
                  {repo.forks_count}
                  <span className="sr-only"> forks</span>
                </span>
                <span className="repo-meta-item repo-updated" title="Last updated on GitHub">
                  <span className="repo-updated-label">Updated </span>
                  <time dateTime={repo.updated_at}>
                    {dateFormatter.format(new Date(repo.updated_at))}
                  </time>
                </span>
              </span>

              <ArrowUpRight
                className="repo-row-arrow"
                size={17}
                strokeWidth={1.5}
                aria-hidden="true"
              />
            </a>
          )
        })}
      </div>
    </div>
  )
}

export function GitHubSkeleton() {
  return (
    <div aria-busy="true" aria-live="polite">
      <span className="sr-only">Loading GitHub repositories…</span>

      <div className="github-stats mt-12 grid grid-cols-2 gap-px border-y border-ink/15 bg-ink/15 md:mt-16 md:grid-cols-4">
        {Array.from({ length: 4 }).map((_, index) => (
          <div key={index} className="bg-paper px-3 py-6 sm:px-5 md:px-7 md:py-8">
            <div className="skeleton h-11 w-20 md:h-14 md:w-24" />
            <div className="skeleton mt-4 h-2 w-28" />
          </div>
        ))}
      </div>

      <div className="mt-14 border-b border-ink/20 pb-4">
        <div className="flex items-center gap-3">
          <div className="skeleton size-9 rounded-full" />
          <div>
            <div className="skeleton h-2 w-36" />
            <div className="skeleton mt-2 h-2 w-48" />
          </div>
        </div>
      </div>

      <div aria-hidden="true">
        {Array.from({ length: 5 }).map((_, index) => (
          <div key={index} className="repo-skeleton">
            <div className="skeleton h-2 w-6" />
            <div>
              <div className="skeleton h-4 w-36 md:w-44" />
              <div className="skeleton mt-3 h-2.5 w-full max-w-xl" />
            </div>
            <div className="skeleton h-2.5 w-40" />
          </div>
        ))}
      </div>
    </div>
  )
}
