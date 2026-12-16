insert into public.blog_categories (name, slug, display_order)
values
  ('Salesforce Administration', 'salesforce-administration', 1),
  ('Flow & Automation', 'flow-automation', 2),
  ('Security & Access', 'security-access', 3),
  ('Reports & Analytics', 'reports-analytics', 4),
  ('Implementation', 'implementation', 5),
  ('Integration & Data', 'integration-data', 6),
  ('CPQ', 'cpq', 7),
  ('Agentforce & AI', 'agentforce-ai', 8)
on conflict (slug) do update
set name = excluded.name,
    display_order = excluded.display_order,
    is_active = true;
