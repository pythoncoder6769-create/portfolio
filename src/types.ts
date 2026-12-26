export interface GitHubProfile {
  login: string
  name: string | null
  avatar_url: string
  html_url: string
  public_repos: number
  followers: number
  following: number
}

export interface GitHubRepo {
  name: string
  full_name: string
  html_url: string
  description: string | null
  language: string | null
  stargazers_count: number
  forks_count: number
  fork: boolean
  updated_at: string
  owner: {
    login: string
  }
}

export interface GitHubBundle {
  profile: GitHubProfile
  repos: GitHubRepo[]
  capsule: GitHubRepo
  fetchedAt: number
}

export interface ContributionDay {
  date: string
  count: number
  level: 0 | 1 | 2 | 3 | 4
}

export interface ContributionCalendar {
  total: number
  days: ContributionDay[]
  fetchedAt: number
}

interface ProjectScreenshot {
  src: string
  alt: string
  label: string
  width: number
  height: number
}

export interface Project {
  id: string
  index: string
  name: string
  repoLabel: string
  repoUrl: string
  tagline: string
  description: string
  bullets: string[]
  stack: string[]
  meta: string[]
  screenshots: ProjectScreenshot[]
  galleryTone: 'ink' | 'paper'
}

export type TechId =
  | 'python'
  | 'rust'
  | 'javascript'
  | 'typescript'
  | 'react'
  | 'html5'
  | 'css3'
  | 'tailwind'

export interface SocialLink {
  id: 'github' | 'discord' | 'instagram'
  index: string
  label: string
  handle: string
  href: string
  avatarSrc?: string
  copyValue?: string
}

export interface CapsuleFeature {
  id: string
  index: string
  label: string
  title: string
  copy: string
  originX: number
  originY: number
  scale: number
  caption: string
}

export interface CapsuleStackItem {
  name: string
  role: string
}

export interface NavItem {
  id: string
  label: string
  index: string
}
