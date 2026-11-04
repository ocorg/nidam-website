import type { Tier } from './pricing';

// Portfolio projects. Texts live in messages/*.json → projects.items.<slug>.
// Screenshots: taken 2026-11-04 from each running system (test/dev data where available),
// client data blurred. Results/outcomes are NOT published until Oussama confirms them (CLAUDE.md §4).
export type Sector = 'commerce' | 'association';

export interface Project {
  slug: 'electro-zaki' | 'lm3allem' | 'solident';
  tier: Tier;
  sector: Sector;
  image: string;
  /** Shown on the detail page only ("how it's built"). */
  stack: string[];
  featured: boolean;
}

export const PROJECTS: Project[] = [
  {
    slug: 'electro-zaki', tier: 'pro', sector: 'commerce', featured: true,
    image: '/projects/electro-zaki/dashboard.webp',
    stack: ['Next.js', 'PostgreSQL (Neon)', 'Cloudflare R2', 'Pusher', 'Telegram', 'PWA'],
  },
  {
    slug: 'lm3allem', tier: 'pro', sector: 'commerce', featured: true,
    image: '/projects/lm3allem/dashboard.webp',
    stack: ['Next.js', 'PostgreSQL (Neon)', 'Cloudflare R2', 'Pusher', 'Telegram', 'PWA'],
  },
  {
    slug: 'solident', tier: 'pro', sector: 'association', featured: true,
    image: '/projects/solident/dashboard.webp',
    stack: ['Next.js', 'PostgreSQL (Neon)', 'Better Auth', 'Cloudflare R2', 'Pusher'],
  },
];

export const FEATURED_PROJECTS = PROJECTS.filter((p) => p.featured);
export const SECTORS: Sector[] = ['commerce', 'association'];

export function getProject(slug: string) {
  return PROJECTS.find((p) => p.slug === slug);
}
