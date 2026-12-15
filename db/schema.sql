-- Rode com: npm run db:migrate
create table if not exists users (
  id text primary key,
  email text not null unique,
  password_hash text not null,
  created_at timestamptz not null default now()
);

create table if not exists sessions (
  token_hash text primary key,
  user_id text not null references users(id) on delete cascade,
  expires_at timestamptz not null,
  created_at timestamptz not null default now()
);

create index if not exists sessions_user_id_idx on sessions (user_id);
create index if not exists sessions_expires_at_idx on sessions (expires_at);

create table if not exists purchases (
  id bigserial primary key,
  email text not null,
  skill_id text not null,
  provider text not null default 'stripe',
  external_id text not null unique,
  amount_cents integer not null default 999,
  currency text not null default 'brl',
  created_at timestamptz not null default now()
);

create index if not exists purchases_email_idx on purchases (email);

create table if not exists download_tokens (
  token_hash text primary key,
  email text not null,
  skill_id text not null,
  expires_at timestamptz not null,
  consumed_at timestamptz,
  created_at timestamptz not null default now()
);

create index if not exists download_tokens_expires_at_idx on download_tokens (expires_at);

create table if not exists processed_events (
  event_id text primary key,
  processed_at timestamptz not null default now()
);

create table if not exists newsletter_subscribers (
  email text primary key,
  source text,
  created_at timestamptz not null default now()
);
