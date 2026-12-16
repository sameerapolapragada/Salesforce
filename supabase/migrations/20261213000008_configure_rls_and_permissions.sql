alter table public.blog_categories enable row level security;
alter table public.blog_posts enable row level security;
alter table public.contacts enable row level security;
alter table public.subscriptions enable row level security;
alter table public.consulting_inquiries enable row level security;
alter table public.consent_events enable row level security;
alter table public.verification_tokens enable row level security;
alter table public.email_events enable row level security;
alter table public.email_jobs enable row level security;
alter table public.rate_limits enable row level security;

revoke all on table
  public.blog_categories,
  public.blog_posts,
  public.contacts,
  public.subscriptions,
  public.consulting_inquiries,
  public.consent_events,
  public.verification_tokens,
  public.email_events,
  public.email_jobs,
  public.rate_limits
from public, anon, authenticated;

grant select on public.blog_categories, public.blog_posts to anon, authenticated;

create policy blog_categories_public_read
  on public.blog_categories
  for select
  to anon, authenticated
  using (is_active = true);

create policy blog_posts_public_read
  on public.blog_posts
  for select
  to anon, authenticated
  using (
    status = 'published'
    and published_at is not null
    and published_at <= now()
  );

revoke all on function public.set_updated_at() from public, anon, authenticated;
revoke all on function public.set_blog_reading_time() from public, anon, authenticated;
revoke all on function public.find_or_create_contact(text, text, text, text, text, text, text) from public, anon, authenticated;
revoke all on function public.request_subscription(text, text, text, text, text, uuid, text, text, text, text, text, text) from public, anon, authenticated;
revoke all on function public.confirm_subscription(text, text, text, text, text) from public, anon, authenticated;
revoke all on function public.unsubscribe_subscription(text) from public, anon, authenticated;
revoke all on function public.create_consulting_inquiry(text, text, text, text, text, text, text, uuid, text, text, text, text, text, text) from public, anon, authenticated;
revoke all on function public.claim_email_jobs(integer) from public, anon, authenticated;
revoke all on function public.complete_email_job(uuid, text) from public, anon, authenticated;
revoke all on function public.fail_email_job(uuid, text) from public, anon, authenticated;
revoke all on function public.suppress_subscription(uuid, text) from public, anon, authenticated;
revoke all on function public.consume_rate_limit(text, text, integer, integer) from public, anon, authenticated;
revoke all on function public.cleanup_rate_limits() from public, anon, authenticated;

grant execute on function public.find_or_create_contact(text, text, text, text, text, text, text) to service_role;
grant execute on function public.request_subscription(text, text, text, text, text, uuid, text, text, text, text, text, text) to service_role;
grant execute on function public.confirm_subscription(text, text, text, text, text) to service_role;
grant execute on function public.unsubscribe_subscription(text) to service_role;
grant execute on function public.create_consulting_inquiry(text, text, text, text, text, text, text, uuid, text, text, text, text, text, text) to service_role;
grant execute on function public.claim_email_jobs(integer) to service_role;
grant execute on function public.complete_email_job(uuid, text) to service_role;
grant execute on function public.fail_email_job(uuid, text) to service_role;
grant execute on function public.suppress_subscription(uuid, text) to service_role;
grant execute on function public.consume_rate_limit(text, text, integer, integer) to service_role;
grant execute on function public.cleanup_rate_limits() to service_role;
