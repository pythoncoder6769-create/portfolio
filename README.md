# Huzaif — Portfolio

Personal portfolio of **Huzaif**, a developer working with Python and web design, currently learning Rust and contributing to open-source projects.

The site is a monochrome editorial grid: oversized Space Grotesk headlines, IBM Plex Mono micro-labels, Instrument Serif italic accents, thin rules, and alternating ink (`#050505`) and paper (`#f0efe9`) sections. Motion is handled by GSAP with Lenis smooth scrolling.

## Highlights

- **Capsule showcase** — a pinned horizontal walkthrough on desktop with a four-tab keyboard-accessible feature tour, architecture panel, launch film, and clear contributor credit.
- **Extruded 3D stack** — eight official technology logos built from real SVG paths and rendered with Three.js, isolated in a lazy-loaded chunk with a clean static grid fallback.
- **Real GitHub data** — profile stats, repositories and a 53-week contribution heatmap sourced from public endpoints, validated and cached, with quiet fallbacks instead of loud error states.
- **Reduced-motion support** — every scroll, pin, prelude and WebGL effect is gated behind `prefers-reduced-motion`; content stays visible and functional without motion or JavaScript animation.
- **Working contact rows** — GitHub, Discord and Instagram links with brand icons, available avatars where they can be retrieved honestly, and a Discord username copy button.

## Tech stack

- **React 19 + TypeScript + Vite 8** for the app shell and build.
- **Tailwind CSS 4** with custom editorial styles in `src/styles/`.
- **GSAP 3, ScrollTrigger and `@gsap/react`** for timelines, masked line reveals, scroll-scrubbed panels, pinned horizontal scroll, the feature-tour zoom, gallery transitions, and the stack's scroll progress.
- **Lenis** for smooth scrolling, driven by the GSAP ticker and updating ScrollTrigger.
- **Three.js, `@react-three/fiber` and `@react-three/drei`** for the 3D stack, loaded on demand in a separate `TechScene` chunk.
- **Lucide React** for interface icons.
- **Fontsource** for self-hosted Space Grotesk (variable), IBM Plex Mono and Instrument Serif (all OFL-1.1).

## Getting started

Requires Node.js `20.19+` or `22.12+` and npm.

| Command | Purpose |
| --- | --- |
| `npm install` | Install dependencies |
| `npm run dev` | Start the Vite dev server |
| `npm run build` | Type-check and build the production bundle into `dist/` |
| `npm run preview` | Serve the production build locally |
| `npm run typecheck` | Run `tsc -b` without emitting files |
| `npm run lint` | Run oxlint |

## Sections

| # | Section | Overview |
| --- | --- | --- |
| — | Prelude | Short typographic intro, skippable with the button or Escape and remembered in `sessionStorage` for the session. |
| — | Hero | Animated wordmark, serif pull line and a short personal statement. |
| 01 | About | Brief natural introduction. |
| 02 | Work — Capsule | Featured contribution, pinned horizontal showcase on desktop: intro, four-tab feature walkthrough, and architecture/credit panel with the launch preview. |
| 02 | Work — More projects | `every-cli` and `hCaptcha_model`, each with tabbed screenshot galleries. |
| 03 | Stack | Extruded 3D technology showcase with an accessible static logo grid fallback. |
| 04 | GitHub | Profile stats, repositories and a GitHub-style contribution calendar. |
| 05 | Contact | A note about paid project work, GitHub, Discord and Instagram rows, a Discord username copy button, and back-to-top. |

## The 3D stack

`src/sections/Skills.tsx` and `src/components/tech/` render eight technologies: Python, JavaScript, TypeScript, Tailwind CSS, HTML5, React, CSS3 and Rust.

- Official SVG marks from the [Devicon](https://devicon.dev) icon set (`src/assets/tech/`) are parsed with `SVGLoader`, converted to shapes, and extruded with `ExtrudeGeometry` including bevels. Each SVG path becomes its own coloured, clear-coated `MeshPhysicalMaterial` layer, lit by directional lights, a procedural Lightformer environment and a subtle reflective floor.
- Scene composition, materials and geometry live in `src/data/tech.ts` and `src/components/tech/TechScene.tsx`. Because `SVGLoader` produces shapes in SVG coordinates, the scene flips the Y axis before extruding; Python's radial-gradient shadow path is skipped and layer order follows the source files.
- On screens at least `900px` wide with a fine pointer and no reduced-motion preference, the scene loads only when the section comes within 500px of the viewport. It renders on demand (`frameloop="demand"`), caps device pixel ratio at 1.5, and pauses when the section leaves the viewport or the tab is hidden.
- Gentle floating, slow rotation, pointer-driven parallax, hover lift/scale emphasis (mirrored in the legend below the stage) and a ScrollTrigger-scrubbed progress value animate the scene.
- `StaticTechGrid` shows the same eight logos as a clean grid whenever the live scene is unavailable: phones and narrow screens, reduced-motion visitors, software-rendered WebGL (SwiftShader, llvmpipe), missing WebGL, a failed lazy chunk, or a lost WebGL context. The grid is plain DOM and visible immediately while the chunk loads.
- There are no percentage scores, progress bars or invented proficiency ratings.

## GitHub data

The GitHub section (`src/hooks/useGitHub.ts`, `src/lib/github.ts`) requests three public, unauthenticated endpoints from `https://api.github.com`:

- `/users/pythoncoder6769-create`
- `/users/pythoncoder6769-create/repos?per_page=100&sort=updated&type=owner`
- `/repos/getcapsule/reimagined`

No token is used or exposed, and nothing is proxied through a server. Responses are cached in `sessionStorage` (`huzaif:github:v1`) for 10 minutes.

Repository ordering is deterministic: the pinned Capsule repository first, then `every-cli` and `hCaptcha_model`, then repositories with descriptions, then original repositories, with forks last; ties fall back to stars and most recent activity. Star totals count non-fork repositories owned by the profile; fork counts are summed across the list.

If the public GitHub API is unreachable, rate-limited or returns an error, the section quietly falls back to the dated snapshot in `src/data/fallback.ts` (captured 26 Dec 2026). The snapshot is labelled `GitHub snapshot · 26 Dec 2026` under the repository list, with no loud banner, retry button or invented counts. A cached session response is shown if available while the request retries, and the request retries automatically when the browser comes back online.

### Contribution calendar

`src/components/github/ContributionGraph.tsx` renders a real 53-week monochrome heatmap from the public, CORS-enabled endpoint:

```text
https://github-contributions-api.jogruber.de/v4/pythoncoder6769-create?y=last
```

This is a third-party mirror of GitHub's public contribution calendar; no official GitHub token is involved. `src/lib/contributions.ts` validates the response before it reaches the UI or cache: it must contain 350–380 consecutive days with integer counts and levels 0–4, and the reported `lastYear` total must equal the sum of daily counts. The hook caches the validated calendar in `sessionStorage` (`huzaif:contributions:v1`) for 30 minutes, shows cached data immediately while refreshing in the background, and retries automatically when the browser comes back online.

Hovering a day shows its date and count in the header readout; the SVG exposes a full text summary for assistive technology. If the calendar cannot be loaded or validated, the section shows a quiet one-line message and a link to the profile's contributions on GitHub. Nothing is estimated or filled in.

## Social links and assets

The contact intro states that Huzaif takes on paid freelance work and asks for the scope, timeline and budget on Discord. The rows below it are defined in `src/data/content.ts` (`SOCIAL_LINKS`):

- **GitHub** — `@pythoncoder6769-create`, linked to `https://github.com/pythoncoder6769-create`; avatar loaded from `avatars.githubusercontent.com`.
- **Discord** — `hsw.jss` (ID `931870436621443093`), linked to `https://discord.com/users/931870436621443093`. The avatar at `public/social/discord-avatar.png` was retrieved once from the public `https://japi.rest/discord/v1/user/931870436621443093` endpoint and stored locally; the official Discord API requires a bot token, so no runtime Discord API call or token is used. The row has a Copy button (Clipboard API with an `execCommand` fallback) that copies `hsw.jss`, shows a temporary `Copied` state and announces the result through a polite live region. If the local avatar is missing, the image hides itself.
- **Instagram** — `@not_huzaif__`, linked to `https://www.instagram.com/not_huzaif__/`. Instagram's public profile HTML is a login shell without profile metadata, so the section shows an icon and username only: no avatar, follower counts or follower claims are invented.

Brand icons for GitHub, Discord and Instagram are inline SVG paths in `src/components/ui/BrandIcon.tsx`.

## Motion and accessibility

- All scroll-triggered entrances, the pinned Capsule showcase, the 3D scene, and the contribution/scroll progress treatments are gated behind `prefers-reduced-motion: no-preference`. With reduced motion, content is visible immediately, Lenis is not initialised, Capsule panels stack vertically without pinning, the prelude is skipped, the launch video stays paused, and the Stack renders its static grid without requesting the 3D chunk.
- The prelude is skipped for the session once seen (`sessionStorage` key `huzaif:intro-seen:v1`) or after pressing Escape or the Skip button.
- The Capsule feature tour uses a `tablist`/`tab`/`tabpanel` pattern with arrow-key, Home and End navigation. Off-screen horizontal panels are marked `inert` so their controls are not reachable while hidden.
- Project galleries use labelled toggle buttons and keyboard focus styles; information is present in text rather than hover-only.
- The 3D canvas has a `role="img"` label, and the same eight technology names are listed in the legend/fallback list.
- External links open in a new tab with `rel="noopener noreferrer"`.
- Scroll-triggered reveals animate opacity rather than toggling visibility, so links below the fold stay reachable by keyboard.

## Accuracy and credit

- **Capsule** (`getcapsule/reimagined`) is a **getcapsule** project. Huzaif is a contributor to the repository — 9 public contributions on GitHub as of 26 Dec 2026 — not its owner. This is stated in the showcase credit, and the contributor graph is linked.
- Project copy and counts are limited to what is shown in the public repositories and this portfolio. There are no invented employers, degrees, awards, testimonials or usage metrics.

## Assets and attributions

- `public/projects/capsule/discover.webp`, `logo.webp` and the launch preview film (`capsule-preview.webm` / `capsule-preview.mp4`, converted from the repository's official launch preview GIF) come from the `getcapsule/reimagined` project and are used to represent it.
- `public/projects/every-cli/*` and `public/projects/hcaptcha/*` are screenshots and outputs of Huzaif's own repositories.
- `src/assets/tech/*.svg` are official technology marks from [Devicon](https://devicon.dev) (MIT license); the marks remain trademarks of their respective owners. Colours follow each logo's source palette when building the 3D layers.
- `src/components/ui/BrandIcon.tsx` uses brand icon paths from [Simple Icons](https://simpleicons.org) (CC0-1.0); the marks remain trademarks of their owners.
- `public/social/discord-avatar.png` is a copy of the public Discord avatar for user ID `931870436621443093`, retrieved via the public `japi.rest` endpoint.
- Interface icons by [Lucide](https://lucide.dev) (ISC). Fonts via Fontsource under OFL-1.1.

## Project structure

```text
src/
  App.tsx                  page composition
  main.tsx                 entry point and style/font imports
  sections/                Hero, About, CapsuleShowcase, OtherProjects, Skills, GitHubSection, Contact
  components/
    layout/                Header, MobileMenu, Prelude, ScrollProgress
    capsule/               FeatureTour, CapsuleFilm
    projects/              ProjectFeature, ProjectGallery
    github/                ContributionGraph, RepoIndex
    tech/                  TechShowcase, TechScene (lazy), StaticTechGrid
    ui/                    SectionMarker, BrandIcon
  hooks/                   useGitHub, useContributions, useRevealScope, useSmoothScroll
  lib/                     GSAP setup, Lenis setup, GitHub client, contributions client, intro helpers, utils
  data/                    content and links, API snapshot, 3D scene layout
  styles/                  Tailwind theme and editorial CSS
  assets/tech/             official technology SVG marks
public/
  favicon.svg              site icon
  projects/                project screenshots and preview clips
  social/                  local Discord avatar
```

## Deployment

`npm run build` emits a static site to `dist/` that can be hosted on any static host. No environment variables are required. The browser talks directly to the public GitHub REST API, the public contribution-calendar endpoint and GitHub's avatar CDN. The 3D scene is split into a separate lazy chunk that is fetched only on eligible devices when the Stack section approaches the viewport.
