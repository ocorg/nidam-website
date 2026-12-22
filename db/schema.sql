-- NIDAM website: quote requests from the contact form.
-- Applied by `npm run db:setup` (safe to run again: only creates what is missing).

create table if not exists leads (
  id             serial primary key,
  created_at     timestamptz not null default now(),
  full_name      text not null check (char_length(full_name) between 2 and 80),
  organization   text check (organization is null or char_length(organization) <= 120),
  org_type       text not null check (org_type in ('commerce', 'sme', 'association', 'agency', 'other')),
  phone          text not null,
  email          text,
  current_tools  text[] not null default '{}',
  message        text not null check (char_length(message) between 10 and 2000),
  preferred_lang text not null check (preferred_lang in ('fr', 'en', 'ar')),
  consent        boolean not null check (consent),
  ip_hash        text not null,           -- SHA-256 of the visitor IP, for rate limiting only
  notified_at    timestamptz,             -- set when the Telegram message was delivered
  status         text not null default 'new' check (status in ('new', 'contacted', 'won', 'lost'))
);

create index if not exists leads_created_at_idx on leads (created_at desc);
create index if not exists leads_ip_recent_idx on leads (ip_hash, created_at);
create index if not exists leads_phone_recent_idx on leads (phone, created_at);
