-- Levee website: organic growth, content and analytics tables.
-- Safe to run on the existing Levee Supabase project. Does not touch existing tables.
-- All tables are server-only: RLS is enabled with no public policies; access uses the service role key.

create table if not exists public.articles (
  id text primary key,
  slug text unique not null,
  title text not null,
  excerpt text default '',
  body text default '',
  category text default 'General',
  tags jsonb default '[]'::jsonb,
  author text default '',
  "seoTitle" text default '',
  "metaDescription" text default '',
  status text default 'draft',
  "publishedAt" timestamptz,
  "updatedAt" timestamptz default now(),
  featured boolean default false,
  "readingMinutes" int default 2
);

create table if not exists public.knowledge (
  id text primary key,
  slug text unique not null,
  title text not null,
  excerpt text default '',
  body text default '',
  category text default 'Getting started',
  tags jsonb default '[]'::jsonb,
  author text default '',
  "seoTitle" text default '',
  "metaDescription" text default '',
  status text default 'draft',
  "publishedAt" timestamptz,
  "updatedAt" timestamptz default now(),
  "readingMinutes" int default 2
);

create table if not exists public.landing_pages (
  id text primary key,
  slug text unique not null,
  title text not null,
  audience text default '',
  headline text default '',
  subhead text default '',
  body text default '',
  "seoTitle" text default '',
  "metaDescription" text default '',
  keywords jsonb default '[]'::jsonb,
  status text default 'draft',
  "publishedAt" timestamptz,
  "updatedAt" timestamptz default now()
);

create table if not exists public.competitors (
  id text primary key,
  name text not null,
  url text default '',
  positioning text default '',
  pricing text default '',
  features jsonb default '[]'::jsonb,
  notes text default '',
  "updatedAt" timestamptz default now()
);

create table if not exists public.visibility_queries (
  id text primary key,
  query text not null,
  platform text default 'perplexity',
  notes text default '',
  "createdAt" timestamptz default now()
);

create table if not exists public.visibility_results (
  id text primary key,
  "queryId" text,
  query text,
  platform text,
  "checkedAt" timestamptz default now(),
  mentioned boolean default false,
  cited boolean default false,
  "citationUrl" text default '',
  competitors jsonb default '[]'::jsonb,
  notes text default '',
  method text default '',
  error text default ''
);

create table if not exists public.social_content (
  id text primary key,
  "articleId" text,
  platform text,
  content text,
  "createdAt" timestamptz default now()
);

create table if not exists public.recommendations (
  id text primary key,
  title text,
  priority text,
  explanation text,
  action text,
  category text,
  status text default 'open',
  "createdAt" timestamptz default now()
);

create table if not exists public.audits (
  id text primary key,
  "createdAt" timestamptz default now(),
  score int,
  pages int,
  checks jsonb default '[]'::jsonb
);

create table if not exists public.referral_events (
  id text primary key,
  path text,
  source text,
  channel text,
  referrer text,
  utm_source text,
  utm_medium text,
  utm_campaign text,
  utm_content text,
  created_at timestamptz default now()
);
create index if not exists referral_events_created_idx on public.referral_events (created_at desc);
create index if not exists referral_events_source_idx on public.referral_events (source);

create table if not exists public.conversion_events (
  id text primary key,
  type text,
  path text,
  source text,
  channel text,
  plan text,
  value numeric default 0,
  created_at timestamptz default now()
);

create table if not exists public.integration_settings (
  id text primary key,
  enabled boolean default false,
  status text default 'not_configured',
  "lastSync" timestamptz,
  config jsonb default '{}'::jsonb
);

create table if not exists public.brand_profile (
  id text primary key,
  name text,
  "legalName" text,
  description text,
  mission text,
  vision text,
  founder text,
  email text,
  colors jsonb default '{}'::jsonb,
  social jsonb default '[]'::jsonb,
  "updatedAt" timestamptz default now()
);

create table if not exists public.crawler_settings (
  id text primary key,
  allow_search_crawlers boolean default true,
  allow_training_crawlers boolean default false,
  notes text default '',
  "updatedAt" timestamptz default now()
);

alter table public.articles enable row level security;
alter table public.knowledge enable row level security;
alter table public.landing_pages enable row level security;
alter table public.competitors enable row level security;
alter table public.visibility_queries enable row level security;
alter table public.visibility_results enable row level security;
alter table public.social_content enable row level security;
alter table public.recommendations enable row level security;
alter table public.audits enable row level security;
alter table public.referral_events enable row level security;
alter table public.conversion_events enable row level security;
alter table public.integration_settings enable row level security;
alter table public.brand_profile enable row level security;
alter table public.crawler_settings enable row level security;
