import type { Tier } from './pricing';

// Portfolio projects. Texts live in messages/*.json → projects.items.<slug>.
// Screenshots come from test copies of each system. "demo: true" = every name, product and price
// on screen is invented; "demo: false" = real screen with client data blurred.
// Results/outcomes are NOT published until Oussama confirms them (CLAUDE.md §4).
export type Sector = 'commerce' | 'association';

export interface Project {
  slug: 'electro-zaki' | 'lm3allem' | 'solident' | 'rabie-herbes';
  tier: Tier;
  sector: Sector;
  demo: boolean;
  shots: {
    desktop: string;
    mobile?: string;
    /** Second large screen, shown on the detail page */
    extra?: string;
  };
  /** The client's own colours, for the project's panel and page header */
  theme: { bg: string; glow: string; accent: string };
  /** Shown on the detail page only ("how it's built"). */
  stack: string[];
  featured: boolean;
}

export const PROJECTS: Project[] = [
  {
    slug: 'electro-zaki', tier: 'pro', sector: 'commerce', featured: true, demo: true,
    shots: {
      desktop: '/projects/electro-zaki/phones.webp',
      mobile: '/projects/electro-zaki/pos-mobile.webp',
    },
    theme: { bg: '#14120d', glow: '#5a4717', accent: '#dcb95a' },
    stack: ['Next.js', 'PostgreSQL (Neon)', 'Cloudflare R2', 'Pusher', 'Telegram', 'PWA'],
  },
  {
    slug: 'lm3allem', tier: 'pro', sector: 'commerce', featured: true, demo: true,
    shots: {
      desktop: '/projects/lm3allem/admin.webp',
      mobile: '/projects/lm3allem/admin-mobile.webp',
    },
    theme: { bg: '#2b1a0e', glow: '#8a5420', accent: '#eab676' },
    stack: ['Next.js', 'PostgreSQL (Neon)', 'Cloudflare R2', 'Pusher', 'Telegram', 'PWA'],
  },
  {
    slug: 'solident', tier: 'pro', sector: 'association', featured: true, demo: true,
    shots: {
      desktop: '/projects/solident/admin.webp',
      mobile: '/projects/solident/site-mobile.webp',
      extra: '/projects/solident/site.webp',
    },
    theme: { bg: '#143a4d', glow: '#2b6f8c', accent: '#f2b632' },
    stack: ['Next.js', 'PostgreSQL (Neon)', 'Better Auth', 'Cloudflare R2', 'Pusher'],
  },
  {
    // Installed on one PC: no phone picture, it would promise something the client does not have
    slug: 'rabie-herbes', tier: 'local', sector: 'commerce', featured: true, demo: true,
    shots: {
      desktop: '/projects/rabie-herbes/agenda.webp',
      extra: '/projects/rabie-herbes/stock.webp',
    },
    theme: { bg: '#123326', glow: '#235f41', accent: '#a3dcb9' },
    stack: ['Electron', 'Next.js', 'PostgreSQL', 'Prisma', 'Better Auth'],
  },
];

export const FEATURED_PROJECTS = PROJECTS.filter((p) => p.featured);
export const SECTORS: Sector[] = ['commerce', 'association'];

export function getProject(slug: string) {
  return PROJECTS.find((p) => p.slug === slug);
}
