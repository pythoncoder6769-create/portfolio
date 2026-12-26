import type {
  CapsuleFeature,
  CapsuleStackItem,
  NavItem,
  Project,
  SocialLink,
} from '../types'

export const GITHUB_URL = 'https://github.com/pythoncoder6769-create'

export const SOCIAL_LINKS: SocialLink[] = [
  {
    id: 'github',
    index: '01',
    label: 'GitHub',
    handle: '@pythoncoder6769-create',
    href: GITHUB_URL,
    avatarSrc: 'https://avatars.githubusercontent.com/u/250795810?v=4',
  },
  {
    id: 'discord',
    index: '02',
    label: 'Discord',
    handle: 'hsw.jss',
    href: 'https://discord.com/users/931870436621443093',
    avatarSrc: '/social/discord-avatar.png',
    copyValue: 'hsw.jss',
  },
  {
    id: 'instagram',
    index: '03',
    label: 'Instagram',
    handle: '@not_huzaif__',
    href: 'https://www.instagram.com/not_huzaif__/',
  },
]

export const NAV_ITEMS: NavItem[] = [
  { id: 'about', label: 'About', index: '01' },
  { id: 'work', label: 'Work', index: '02' },
  { id: 'stack', label: 'Stack', index: '03' },
  { id: 'github', label: 'GitHub', index: '04' },
  { id: 'contact', label: 'Contact', index: '05' },
]

export const CAPSULE = {
  repoUrl: 'https://github.com/getcapsule/reimagined',
  tagline: 'All your music, in one place.',
  description:
    'An open-source desktop music player for Windows and Linux. Capsule brings local files, YouTube Music, playlist imports and timed lyrics into one cover-tinted glass interface.',
  meta: ['Open source', 'Windows / Linux', 'GPL-3.0', 'Rust + Iced'],
  credit:
    'Capsule is a getcapsule project. Huzaif is a contributor to the repository — 9 public contributions on GitHub — not its owner.',
  creditUrl: 'https://github.com/getcapsule/reimagined/graphs/contributors',
  screenshots: {
    discover: {
      src: '/projects/capsule/discover.webp',
      alt: 'Capsule desktop app showing its Discover view with album artwork and a local music queue.',
      width: 1080,
      height: 740,
    },
    logo: {
      src: '/projects/capsule/logo.webp',
      alt: '',
      width: 256,
      height: 256,
    },
  },
  features: [
    {
      id: 'discover',
      index: '01',
      label: 'Discover',
      title: 'Discover & stream',
      copy: 'Search YouTube Music and stream straight into the playback pipeline without saving audio to disk. Import public playlists from Spotify, Apple Music and SoundCloud — imported tracks resolve to matching YouTube Music recordings when played.',
      originX: 52,
      originY: 40,
      scale: 1.62,
      caption: 'Discover view · album rails and picks',
    },
    {
      id: 'library',
      index: '02',
      label: 'Library & queue',
      title: 'Your library, indexed locally',
      copy: 'Point Capsule at a local music folder and it builds an SQLite-backed library and playlist store on your device. Queue management, shuffle, repeat, seeking and volume controls sit along the bottom edge.',
      originX: 15,
      originY: 55,
      scale: 1.62,
      caption: 'Sidebar · browse, library and playlists',
    },
    {
      id: 'formats',
      index: '03',
      label: 'Formats & playback',
      title: 'Six formats. Native playback.',
      copy: 'Play MP3, FLAC, WAV, Vorbis, AAC and Opus from your own collection. Local files use the same decoding and audio output pipeline as online streams, with buffered playback and bounded resources.',
      originX: 50,
      originY: 96,
      scale: 1.72,
      caption: 'Playback bar · transport, seek and volume',
    },
    {
      id: 'lyrics',
      index: '04',
      label: 'Lyrics & glass',
      title: 'Lyrics in time. Glass that listens.',
      copy: 'Synchronized lyrics are fetched while the lyrics panel is open, from LRCLIB, NetEase or KuGou. The interface takes its tint from cover art, with adjustable glass opacity and background blur. No telemetry — library and playlist data stay on your device.',
      originX: 50,
      originY: 50,
      scale: 1,
      caption: 'Discover view · full interface',
    },
  ] satisfies CapsuleFeature[],
  stack: [
    { name: 'Rust', role: 'Language' },
    { name: 'Iced', role: 'Interface' },
    { name: 'Symphonia', role: 'Decoding' },
    { name: 'CPAL', role: 'Audio output' },
    { name: 'SQLite', role: 'Library & cache' },
    { name: 'yt-dlp', role: 'Stream resolution' },
  ] satisfies CapsuleStackItem[],
  architecture:
    'Native decoding and output, modular providers, and a local index keep the player efficient. Online requests go directly from your machine to each provider; the player sends no telemetry.',
} as const

export const PROJECTS: Project[] = [
  {
    id: 'every-cli',
    index: '02',
    name: 'every-cli',
    repoLabel: 'pythoncoder6769-create / every-cli',
    repoUrl: 'https://github.com/pythoncoder6769-create/every-cli',
    tagline: 'One terminal. Every kind of stream.',
    description:
      'A terminal streaming client and media centre. Anime, movies, TV series, cartoons, music, YouTube and live IPTV sit behind one menu, written in POSIX shell.',
    bullets: [
      'fzf find-as-you-type navigation, with playback handled by mpv and streams resolved by yt-dlp.',
      'A terminal music player with 24-bit TrueColor cover art and synced lyrics from LRCLIB.',
      'One script for seven media modes, on Linux, macOS and Windows.',
    ],
    stack: ['POSIX sh', 'mpv', 'fzf', 'yt-dlp', 'curl'],
    meta: ['Shell', 'Linux · macOS · Windows', 'MIT'],
    galleryTone: 'ink',
    screenshots: [
      {
        src: '/projects/every-cli/main-menu.webp',
        alt: 'every-cli terminal window showing its main menu with seven media categories, including anime, movies, TV, cartoons, music, YouTube and live TV.',
        label: 'Main menu',
        width: 1040,
        height: 680,
      },
      {
        src: '/projects/every-cli/music-player.webp',
        alt: 'every-cli music player in a terminal, showing blocky TrueColor album art beside highlighted synchronised lyrics.',
        label: 'Music player',
        width: 1024,
        height: 513,
      },
      {
        src: '/projects/every-cli/streaming.webp',
        alt: 'every-cli active playback screen showing an anime stream resolved from HiAnime at 1080p and playing through mpv.',
        label: 'Active playback',
        width: 1040,
        height: 520,
      },
    ],
  },
  {
    id: 'hcaptcha-model',
    index: '03',
    name: 'hCaptcha_model',
    repoLabel: 'pythoncoder6769-create / hCaptcha_model',
    repoUrl: 'https://github.com/pythoncoder6769-create/hCaptcha_model',
    tagline: 'Geometry over guesswork.',
    description:
      'A computer-vision experiment in Python. Given an hCaptcha pie-slice challenge, it works out which circle is divided unevenly — with no machine-learning model and no GPU.',
    bullets: [
      'Circle detection followed by white-spoke extraction and angular gap scoring.',
      'An unevenness score ranks the candidates before one is chosen.',
      'Built with OpenCV and NumPy only — no YOLO, ONNX, TensorFlow or PyTorch.',
    ],
    stack: ['Python', 'OpenCV', 'NumPy'],
    meta: ['Python', 'Computer vision', 'MIT'],
    galleryTone: 'paper',
    screenshots: [
      {
        src: '/projects/hcaptcha/output-1.webp',
        alt: 'hCaptcha uneven pie slices challenge with candidate circles outlined in green, yellow and red, and spoke-angle labels above each slice.',
        label: 'Detection 01',
        width: 519,
        height: 574,
      },
      {
        src: '/projects/hcaptcha/output-2.webp',
        alt: 'Second hCaptcha challenge image showing four outlined pie-slice candidates with angle labels and a highlighted selection.',
        label: 'Detection 02',
        width: 518,
        height: 569,
      },
      {
        src: '/projects/hcaptcha/output-3.webp',
        alt: 'Third hCaptcha challenge image showing the detector marking candidate circles and uneven slice scores.',
        label: 'Detection 03',
        width: 519,
        height: 568,
      },
    ],
  },
]
