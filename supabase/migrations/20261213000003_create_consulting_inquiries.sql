create table public.consulting_inquiries (
  id uuid primary key default gen_random_uuid(),
  contact_id uuid not null references public.contacts (id),
  submitted_name text not null,
  submitted_company text,
  service_interest text not null,
  project_description text not null,
  estimated_budget text,
  status text not null default 'new',
  source_page text,
  source_article_id uuid references public.blog_posts (id),
  utm_source text,
  utm_medium text,
  utm_campaign text,
  quoted_amount numeric,
  currency text not null default 'USD',
  admin_notes text,
  follow_up_at timestamptz,
  last_contacted_at timestamptz,
  closed_at timestamptz,
  idempotency_key text not null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint consulting_inquiries_idempotency_key unique (idempotency_key),
  constraint consulting_inquiries_status_check check (
    status in (
      'new',
      'contacted',
      'consultation_scheduled',
      'qualified',
      'proposal_sent',
      'closed_won',
      'closed_lost',
      'spam'
    )
  ),
  constraint consulting_inquiries_service_check check (
    service_interest in (
      'reports-dashboards',
      'salesforce-administration',
      'flow-automation',
      'security-access-review',
      'general-inquiry'
    )
  ),
  constraint consulting_inquiries_name_not_blank check (length(btrim(submitted_name)) > 0),
  constraint consulting_inquiries_description_not_blank check (length(btrim(project_description)) > 0)
);

create index consulting_inquiries_contact_created_idx
  on public.consulting_inquiries (contact_id, created_at desc);

create index consulting_inquiries_status_idx
  on public.consulting_inquiries (status);
