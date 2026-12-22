import createMiddleware from 'next-intl/middleware';
import { routing } from './lib/navigation';

// Next.js 16 "proxy" (formerly middleware): sends visitors to their language, e.g. "/" → "/fr".
const handleI18n = createMiddleware(routing);

export function proxy(request: Parameters<typeof handleI18n>[0]) {
  return handleI18n(request);
}

export const config = {
  // Everything except API routes, Next.js internals and files with an extension (images, sitemap.xml…)
  matcher: ['/((?!api|_next|_vercel|.*\\..*).*)'],
};
