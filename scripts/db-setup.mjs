// Creates the "leads" table in the Neon database from db/schema.sql.
// Usage (PowerShell or any terminal):  npm run db:setup
// Reads DATABASE_URL from .env.local. Safe to run several times.
import { readFileSync, existsSync } from 'node:fs'
import { neon } from '@neondatabase/serverless'

if (existsSync('.env.local')) process.loadEnvFile('.env.local')
const url = process.env.DATABASE_URL
if (!url) {
  console.error('DATABASE_URL is missing. Add it to .env.local first (see .env.example).')
  process.exit(1)
}

const sql = neon(url)
const statements = readFileSync('db/schema.sql', 'utf8')
  .replace(/--.*$/gm, '')
  .split(';')
  .map((s) => s.trim())
  .filter(Boolean)

for (const statement of statements) await sql.query(statement)
const [{ count }] = await sql.query('select count(*)::int as count from leads')
console.log(`✓ Table "leads" is ready (${count} request(s) stored).`)
