-- Local-only draft articles for empty-state and access tests.
-- These rows stay draft, so they are not publicly readable.
-- supabase db reset loads this file. Hosted db push does not.

insert into public.blog_posts (
  category_id,
  title,
  slug,
  excerpt,
  content,
  tags,
  status,
  is_featured
)
select
  category.id,
  '[Local draft] Flow checklist',
  'local-draft-flow-checklist',
  'Local test draft. This article must not appear on the public site.',
  E'## Local only\n\nThis draft exists so local tests can confirm unpublished posts stay private.',
  array['local', 'draft'],
  'draft',
  false
from public.blog_categories category
where category.slug = 'flow-automation'
on conflict (slug) do nothing;
