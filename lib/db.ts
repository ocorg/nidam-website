import 'server-only';
import { neon } from '@neondatabase/serverless';

// Neon over HTTP: one query per request, no connection pool to manage on Vercel.
// DATABASE_URL lives in .env.local (local) and in Vercel environment variables (production).
export function db() {
  const url = process.env.DATABASE_URL;
  if (!url) throw new Error('DATABASE_URL is not set');
  return neon(url);
}
