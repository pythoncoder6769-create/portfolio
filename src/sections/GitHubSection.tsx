import { useEffect } from 'react'
import { ContributionGraph } from '../components/github/ContributionGraph'
import { GitHubSkeleton, GitHubStats, RepoIndex } from '../components/github/RepoIndex'
import { SectionMarker } from '../components/ui/SectionMarker'
import { SNAPSHOT_LABEL } from '../data/fallback'
import { useGitHub } from '../hooks/useGitHub'
import { useRevealScope } from '../hooks/useRevealScope'
import { ScrollTrigger } from '../lib/gsap'
import { summarizeRepos } from '../lib/github'

export function GitHubSection() {
  const scope = useRevealScope<HTMLElement>()
  const { state, display } = useGitHub()

  const loading = state.status === 'loading'
  const { profile, repos, capsule } = display

  const allRepos = [
    capsule,
    ...repos.filter((repo) => repo.full_name !== capsule.full_name),
  ]
  const summary = summarizeRepos(repos)
  const showingSnapshot = !state.data

  useEffect(() => {
    const frame = window.requestAnimationFrame(() => ScrollTrigger.refresh())
    return () => window.cancelAnimationFrame(frame)
  }, [state.status, state.refreshing])

  return (
    <section
      ref={scope}
      id="github"
      className="section-light relative bg-paper text-ink"
      aria-labelledby="github-heading"
    >
      <div className="mx-auto w-full max-w-[1680px] px-5 py-20 sm:px-7 md:px-10 md:py-28 lg:py-36">
        <SectionMarker index="04" label="GitHub" />

        <div className="mt-12 grid gap-7 md:mt-16 lg:grid-cols-12 lg:gap-8">
          <h2
            id="github-heading"
            data-reveal
            data-reveal-lines
            className="text-[clamp(2.6rem,6.6vw,6.8rem)] leading-[0.9] font-medium tracking-[-0.055em] lg:col-span-7"
          >
            <span className="line-mask">
              <span className="line-inner">Open source,</span>
            </span>
            <span className="line-mask">
              <span className="line-inner">
                <em className="font-serif font-normal italic">in public.</em>
              </span>
            </span>
          </h2>

          <p
            data-reveal
            className="max-w-md text-[1.02rem] leading-[1.6] text-ink/65 lg:col-span-4 lg:col-start-9 lg:self-end lg:justify-self-end lg:pb-2"
          >
            Repositories, contributions and the languages behind them, pulled from GitHub.
          </p>
        </div>

        {loading ? (
          <GitHubSkeleton />
        ) : (
          <>
            <GitHubStats profile={profile} summary={summary} />
            <ContributionGraph />
            <RepoIndex
              profile={profile}
              repos={allRepos}
              pinnedFullName={capsule.full_name}
            />
            {showingSnapshot ? (
              <p className="mt-8 font-mono text-[0.5625rem] tracking-[0.12em] text-ink/45 uppercase">
                GitHub snapshot · {SNAPSHOT_LABEL}
              </p>
            ) : null}
          </>
        )}
      </div>
    </section>
  )
}
