create table public.contacts (
  id uuid primary key default gen_random_uuid(),
  email text not null,
  first_name text,
  last_name text,
  company_name text,
  email_verified_at timestamptz,
  first_touch_source text,
  first_touch_medium text,
  first_touch_campaign text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint contacts_email_normalized check (email = lower(btrim(email)) and email ~ '^[^[:space:]@]+@[^[:space:]@]+\.[^[:space:]@]+$'),
  constraint contacts_email_key unique (email)
);

create table public.subscriptions (
  id uuid primary key default gen_random_uuid(),
  contact_id uuid not null references public.contacts (id),
  status text not null default 'pending',
  consent_version text not null,
  subscribed_at timestamptz not null default now(),
  confirmed_at timestamptz,
  unsubscribed_at timestamptz,
  suppressed_at timestamptz,
  source_page text,
  source_article_id uuid references public.blog_posts (id),
  utm_source text,
  utm_medium text,
  utm_campaign text,
  provider_contact_id text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint subscriptions_contact_key unique (contact_id),
  constraint subscriptions_status_check check (status in ('pending', 'active', 'unsubscribed', 'bounced', 'suppressed'))
);

create index subscriptions_status_idx on public.subscriptions (status);
