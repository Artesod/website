export interface Project {
  id: string
  title: string
  year: number
  description: string
  longDescription: string
  highlights: string[]
  tech: string[]
  liveUrl?: string
  githubUrl?: string
  featured: boolean
  image?: string
  /** Real screenshots, first is the hero shot. */
  shots?: { src: string; alt: string }[]
  /** Looping screen recording, served as `${src}.mp4` (H.264) with a poster. Replaces the hero shot. */
  video?: { src: string; poster: string; label: string }
  theme?: 'perfect-season'
}

export const projects: Project[] = [
  {
    id: 'rebel-budget',
    video: {
      src: '/videos/rebel-budget',
      poster: '/videos/rebel-budget-poster.webp',
      label: 'Rebel Budget screen recording: logging a $12.50 taco lunch and watching the weekly budget, XP, and recent log update (sample data)',
    },
    shots: [
      { src: '/images/portfolio/rebel-budget/dashboard.webp', alt: 'Rebel Budget dashboard: the pet on its LCD, weekly budget left, level and recent log (sample data)' },
      { src: '/images/portfolio/rebel-budget/analytics.webp', alt: 'Rebel Budget weekly spending report and category breakdown (sample data)' },
    ],
    title: 'Rebel Budget',
    year: 2026,
    description: 'Gamified AI budgeting app: a pocket pet whose mood tracks your weekly spending.',
    longDescription:
      'An installable budgeting app built like a handheld pet console. Set a weekly budget and log what you spend, and the pet’s mood, XP, and streak react. An OpenAI assistant answers questions about your spending and turns chat messages into expenses.',
    highlights: [
      'OpenAI tool-calling assistant that looks up your budget, spending, and past expenses, and drafts new expenses from plain chat',
      'Pet mood, XP, levels, and streaks driven by spending against a weekly budget',
      'Installable PWA with an offline service worker, home-screen shortcuts, and sign-in that rides out server cold starts',
      'FastAPI and SQLAlchemy backend on Supabase PostgreSQL, with JWT auth, bcrypt hashing, CSP headers, and per-user AI rate limits',
      'One Docker image deployed to Render with health checks and auto-deploys, plus a GitHub Actions database keep-alive',
    ],
    tech: ['React', 'TypeScript', 'FastAPI', 'PostgreSQL', 'Supabase', 'OpenAI API', 'Docker', 'PWA'],
    liveUrl: 'https://rebel-budget.onrender.com/',
    githubUrl: 'https://github.com/Artesod/rebel-budget',
    featured: true,
  },
  {
    id: 'perfect-season',
    video: {
      src: '/videos/perfect-season',
      poster: '/videos/perfect-season-poster.webp',
      label: 'Perfect Season screen recording: starting an all-time run, rolling a franchise, and drafting players',
    },
    shots: [
      { src: '/images/portfolio/perfect-season/draft.webp', alt: 'Perfect Season draft screen: round 1 player picks, cap sheet, and roster' },
      { src: '/images/portfolio/perfect-season/home.webp', alt: 'Perfect Season home screen with new-run settings and career badges' },
    ],
    title: 'Perfect Season',
    year: 2026,
    description: 'Roguelike NBA team-builder: draft a roster, chase 82–0 and a championship.',
    longDescription:
      'Browser-based roguelike where you draft an NBA roster, survive random season events, and chase a perfect 82–0 record and a championship.',
    highlights: [
      'Roguelike draft loop with player traits, badges, and random season events',
      'Seeded runs so friends can replay and challenge the same season',
      'Global leaderboard and shareable results backed by Supabase',
    ],
    tech: ['React', 'TypeScript', 'Vite', 'Zustand', 'Supabase', 'PostgreSQL'],
    liveUrl: 'https://artesod.github.io/perfect-season/',
    githubUrl: 'https://github.com/Artesod/perfect-season',
    featured: false,
    theme: 'perfect-season',
  },
  {
    id: 'percipia-website',
    video: {
      src: '/videos/percipia-website',
      poster: '/videos/percipia-website-poster.webp',
      label: 'Percipia website screen recording: scrolling the homepage product story',
    },
    shots: [
      { src: '/images/portfolio/percipia_website/welcome.webp', alt: 'Percipia homepage hero: We are Percipia' },
      { src: '/images/portfolio/percipia_website/news.webp', alt: 'Percipia news page' },
    ],
    title: 'Percipia Website',
    year: 2026,
    description: 'Corporate website with comprehensive admin system for content and business management.',
    longDescription:
      'Public-facing corporate site with a role-based admin panel, real-time monitoring dashboard, secure session management with audit logging, and full SEO optimization.',
    highlights: [
      'Role-based admin panel with granular content permissions',
      'Real-time monitoring dashboard for site analytics',
      'Secure session auth with audit logging for all admin actions',
      'SEO-optimized static pages with structured data markup',
    ],
    tech: ['HTML', 'CSS', 'JavaScript', 'Go'],
    liveUrl: 'https://percipia.com/',
    featured: false,
  },
]
