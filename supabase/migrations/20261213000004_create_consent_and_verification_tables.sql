create table public.consent_events (
  id uuid primary key default gen_random_uuid(),
  contact_id uuid not null references public.contacts (id),
  subscription_id uuid references public.subscriptions (id),
  event_type text not null,
  consent_text text,
  consent_version text not null,
  source_page text,
  created_at timestamptz not null default now(),
  constraint consent_events_type_check check (
    event_type in (
      'subscription_requested',
      'subscription_confirmed',
      'subscription_cancelled',
      'subscription_suppressed',
      'subscription_reactivated'
    )
  )
);

create index consent_events_contact_created_idx
  on public.consent_events (contact_id, created_at desc);

create table public.verification_tokens (
  id uuid primary key default gen_random_uuid(),
  subscription_id uuid not null references public.subscriptions (id),
  token_hash text not null,
  purpose text not null,
  expires_at timestamptz not null,
  used_at timestamptz,
  revoked_at timestamptz,
  created_at timestamptz not null default now(),
  constraint verification_tokens_hash_key unique (token_hash),
  constraint verification_tokens_purpose_check check (purpose in ('confirm_subscription', 'unsubscribe'))
);

create index verification_tokens_subscription_purpose_idx
  on public.verification_tokens (subscription_id, purpose);

create index verification_tokens_expires_at_idx
  on public.verification_tokens (expires_at);
