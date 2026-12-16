create table public.email_events (
  id uuid primary key default gen_random_uuid(),
  contact_id uuid references public.contacts (id),
  subscription_id uuid references public.subscriptions (id),
  inquiry_id uuid references public.consulting_inquiries (id),
  provider_event_id text not null,
  provider_message_id text,
  email_type text,
  event_type text not null,
  occurred_at timestamptz not null,
  created_at timestamptz not null default now(),
  constraint email_events_provider_event_key unique (provider_event_id),
  constraint email_events_type_check check (
    event_type in ('sent', 'delivered', 'bounced', 'complained', 'failed', 'unsubscribed')
  )
);

create index email_events_subscription_idx on public.email_events (subscription_id);
create index email_events_message_idx on public.email_events (provider_message_id);

create table public.email_jobs (
  id uuid primary key default gen_random_uuid(),
  contact_id uuid references public.contacts (id),
  subscription_id uuid references public.subscriptions (id),
  inquiry_id uuid references public.consulting_inquiries (id),
  email_type text not null,
  status text not null default 'pending',
  idempotency_key text not null,
  attempt_count integer not null default 0,
  max_attempts integer not null default 5,
  next_attempt_at timestamptz not null default now(),
  locked_at timestamptz,
  provider_message_id text,
  last_error_code text,
  encrypted_payload text,
  sent_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint email_jobs_idempotency_key unique (idempotency_key),
  constraint email_jobs_status_check check (status in ('pending', 'processing', 'sent', 'failed', 'cancelled')),
  constraint email_jobs_type_check check (
    email_type in (
      'subscription_confirmation',
      'subscriber_welcome',
      'consulting_inquiry_notification',
      'consulting_inquiry_acknowledgment'
    )
  ),
  constraint email_jobs_attempt_check check (attempt_count >= 0 and max_attempts > 0)
);

create index email_jobs_claim_idx
  on public.email_jobs (status, next_attempt_at);
