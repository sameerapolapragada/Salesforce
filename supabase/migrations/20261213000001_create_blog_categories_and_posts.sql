create extension if not exists pgcrypto;

create table public.blog_categories (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  slug text not null,
  description text,
  display_order integer not null default 0,
  is_active boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint blog_categories_name_not_blank check (length(btrim(name)) > 0),
  constraint blog_categories_slug_format check (slug ~ '^[a-z0-9]+(?:-[a-z0-9]+)*$'),
  constraint blog_categories_slug_key unique (slug)
);

create table public.blog_posts (
  id uuid primary key default gen_random_uuid(),
  category_id uuid not null references public.blog_categories (id),
  title text not null,
  slug text not null,
  excerpt text not null default '',
  content text not null default '',
  cover_image_url text,
  cover_image_alt text,
  author_name text not null default 'Sameera Polapragada',
  tags text[] not null default '{}',
  seo_title text,
  seo_description text,
  canonical_url text,
  reading_time_minutes integer,
  related_service_id text,
  is_featured boolean not null default false,
  status text not null default 'draft',
  published_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint blog_posts_title_not_blank check (length(btrim(title)) > 0),
  constraint blog_posts_slug_format check (slug ~ '^[a-z0-9]+(?:-[a-z0-9]+)*$'),
  constraint blog_posts_slug_key unique (slug),
  constraint blog_posts_status_check check (status in ('draft', 'published', 'archived')),
  constraint blog_posts_published_timestamp check (status <> 'published' or published_at is not null),
  constraint blog_posts_reading_time_check check (reading_time_minutes is null or reading_time_minutes > 0),
  constraint blog_posts_service_check check (
    related_service_id is null
    or related_service_id in (
      'reports-dashboards',
      'salesforce-administration',
      'flow-automation',
      'security-access-review',
      'general-inquiry'
    )
  )
);

create index blog_posts_status_published_at_idx
  on public.blog_posts (status, published_at desc);

create index blog_posts_category_id_idx
  on public.blog_posts (category_id);

create index blog_posts_tags_gin
  on public.blog_posts using gin (tags);

create or replace function public.set_blog_reading_time()
returns trigger
language plpgsql
set search_path = public
as $$
declare
  words integer;
begin
  words := coalesce(array_length(regexp_split_to_array(btrim(coalesce(new.content, '')), '\s+'), 1), 0);
  if words = 0 then
    new.reading_time_minutes := 1;
  else
    new.reading_time_minutes := greatest(1, ceil(words / 200.0)::integer);
  end if;
  return new;
end;
$$;

create trigger blog_posts_reading_time
  before insert or update of content on public.blog_posts
  for each row
  execute function public.set_blog_reading_time();
