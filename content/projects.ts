import type { Tier } from './pricing';

// Portfolio projects. Texts live in messages/*.json → home.projects.items.<slug>.
// Screenshots: taken 2026-11-04 from each running system (test/dev data where available),
// chosen to show no customer names, phone numbers or margins. Results/outcomes are NOT
// published until Oussama confirms them (CLAUDE.md §4).
export interface Project {
  slug: 'electro-zaki' | 'lm3allem' | 'solident';
  tier: Tier;
  image: string;
  featured: boolean;
}

export const PROJECTS: Project[] = [
  { slug: 'electro-zaki', tier: 'pro', image: '/projects/electro-zaki/dashboard.webp', featured: true },
  { slug: 'lm3allem',     tier: 'pro', image: '/projects/lm3allem/dashboard.webp',     featured: true },
  { slug: 'solident',     tier: 'pro', image: '/projects/solident/dashboard.webp',     featured: true },
];

export const FEATURED_PROJECTS = PROJECTS.filter((p) => p.featured);
