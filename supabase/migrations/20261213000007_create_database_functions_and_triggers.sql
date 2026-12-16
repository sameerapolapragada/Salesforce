create or replace function public.set_updated_at()
returns trigger
language plpgsql
set search_path = public
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

create trigger blog_categories_updated_at before update on public.blog_categories
  for each row execute function public.set_updated_at();
create trigger blog_posts_updated_at before update on public.blog_posts
  for each row execute function public.set_updated_at();
create trigger contacts_updated_at before update on public.contacts
  for each row execute function public.set_updated_at();
create trigger subscriptions_updated_at before update on public.subscriptions
  for each row execute function public.set_updated_at();
create trigger consulting_inquiries_updated_at before update on public.consulting_inquiries
  for each row execute function public.set_updated_at();
create trigger email_jobs_updated_at before update on public.email_jobs
  for each row execute function public.set_updated_at();

create or replace function public.find_or_create_contact(
  p_email text,
  p_first_name text,
  p_last_name text,
  p_company_name text,
  p_source text,
  p_medium text,
  p_campaign text
)
returns uuid
language plpgsql
security invoker
set search_path = public
as $$
declare
  normalized text;
  contact_id uuid;
begin
  normalized := lower(btrim(coalesce(p_email, '')));
  if normalized !~ '^[^[:space:]@]+@[^[:space:]@]+\.[^[:space:]@]+$' then
    raise exception 'invalid_email' using errcode = '22023';
  end if;

  insert into public.contacts (
    email, first_name, last_name, company_name,
    first_touch_source, first_touch_medium, first_touch_campaign
  )
  values (
    normalized,
    nullif(btrim(coalesce(p_first_name, '')), ''),
    nullif(btrim(coalesce(p_last_name, '')), ''),
    nullif(btrim(coalesce(p_company_name, '')), ''),
    nullif(btrim(coalesce(p_source, '')), ''),
    nullif(btrim(coalesce(p_medium, '')), ''),
    nullif(btrim(coalesce(p_campaign, '')), '')
  )
  on conflict (email) do update set
    first_name = case
      when public.contacts.email_verified_at is null and public.contacts.first_name is null
        then excluded.first_name
      else public.contacts.first_name
    end,
    last_name = case
      when public.contacts.email_verified_at is null and public.contacts.last_name is null
        then excluded.last_name
      else public.contacts.last_name
    end,
    company_name = case
      when public.contacts.email_verified_at is null and public.contacts.company_name is null
        then excluded.company_name
      else public.contacts.company_name
    end
  returning id into contact_id;

  return contact_id;
end;
$$;

create or replace function public.request_subscription(
  p_email text,
  p_first_name text,
  p_consent_text text,
  p_consent_version text,
  p_source_page text,
  p_source_article_id uuid,
  p_utm_source text,
  p_utm_medium text,
  p_utm_campaign text,
  p_token_hash text,
  p_encrypted_payload text,
  p_idempotency_key text
)
returns text
language plpgsql
security invoker
set search_path = public
as $$
declare
  v_contact_id uuid;
  subscription public.subscriptions%rowtype;
begin
  if coalesce(btrim(p_consent_text), '') = '' or coalesce(btrim(p_token_hash), '') = '' then
    raise exception 'consent_required' using errcode = '22023';
  end if;

  v_contact_id := public.find_or_create_contact(
    p_email, p_first_name, null, null, p_utm_source, p_utm_medium, p_utm_campaign
  );

  insert into public.subscriptions (
    contact_id, status, consent_version, subscribed_at, source_page, source_article_id,
    utm_source, utm_medium, utm_campaign
  )
  values (
    v_contact_id, 'pending', p_consent_version, now(), p_source_page, p_source_article_id,
    p_utm_source, p_utm_medium, p_utm_campaign
  )
  on conflict (contact_id) do nothing
  returning * into subscription;

  if subscription.id is null then
    select * into subscription
    from public.subscriptions
    where contact_id = v_contact_id
    for update;
  end if;

  if subscription.status = 'active' then
    return 'already_active';
  end if;

  if subscription.status in ('bounced', 'suppressed') then
    return 'suppressed';
  end if;

  update public.subscriptions
  set status = 'pending',
      consent_version = p_consent_version,
      subscribed_at = now(),
      confirmed_at = null,
      unsubscribed_at = case when status = 'unsubscribed' then unsubscribed_at else null end,
      source_page = p_source_page,
      source_article_id = p_source_article_id,
      utm_source = p_utm_source,
      utm_medium = p_utm_medium,
      utm_campaign = p_utm_campaign
  where id = subscription.id;

  update public.verification_tokens
  set revoked_at = now()
  where subscription_id = subscription.id
    and purpose = 'confirm_subscription'
    and used_at is null
    and revoked_at is null;

  update public.email_jobs
  set status = 'cancelled', encrypted_payload = null
  where subscription_id = subscription.id
    and email_type = 'subscription_confirmation'
    and status in ('pending', 'processing');

  insert into public.verification_tokens (subscription_id, token_hash, purpose, expires_at)
  values (subscription.id, p_token_hash, 'confirm_subscription', now() + interval '24 hours');

  insert into public.consent_events (
    contact_id, subscription_id, event_type, consent_text, consent_version, source_page
  )
  values (
    v_contact_id, subscription.id, 'subscription_requested', p_consent_text, p_consent_version, p_source_page
  );

  insert into public.email_jobs (
    contact_id, subscription_id, email_type, idempotency_key, encrypted_payload
  )
  values (
    v_contact_id, subscription.id, 'subscription_confirmation', p_idempotency_key, p_encrypted_payload
  );

  return 'pending';
end;
$$;

create or replace function public.confirm_subscription(
  p_token_hash text,
  p_unsubscribe_token_hash text,
  p_welcome_payload text,
  p_welcome_idempotency_key text,
  p_recipient_email text
)
returns text
language plpgsql
security invoker
set search_path = public
as $$
declare
  token public.verification_tokens%rowtype;
  subscription public.subscriptions%rowtype;
  recipient text;
begin
  select * into token
  from public.verification_tokens
  where token_hash = p_token_hash
    and purpose = 'confirm_subscription'
  for update;

  if token.id is null then
    return 'invalid';
  end if;
  if token.used_at is not null then
    return 'used';
  end if;
  if token.revoked_at is not null or token.expires_at <= now() then
    return 'expired';
  end if;

  select * into subscription
  from public.subscriptions
  where id = token.subscription_id
  for update;

  if subscription.status in ('bounced', 'suppressed') then
    return 'suppressed';
  end if;
  if subscription.status = 'active' then
    return 'used';
  end if;

  select email into recipient
  from public.contacts
  where id = subscription.contact_id;

  if recipient is null or lower(btrim(coalesce(p_recipient_email, ''))) <> recipient then
    raise exception 'recipient_mismatch' using errcode = '22023';
  end if;

  update public.verification_tokens set used_at = now() where id = token.id;

  update public.subscriptions
  set status = 'active',
      confirmed_at = now(),
      unsubscribed_at = null
  where id = subscription.id;

  update public.contacts
  set email_verified_at = coalesce(email_verified_at, now())
  where id = subscription.contact_id;

  insert into public.consent_events (
    contact_id, subscription_id, event_type, consent_version, source_page
  )
  values (
    subscription.contact_id, subscription.id, 'subscription_confirmed', subscription.consent_version, subscription.source_page
  );

  insert into public.verification_tokens (subscription_id, token_hash, purpose, expires_at)
  values (
    subscription.id,
    p_unsubscribe_token_hash,
    'unsubscribe',
    now() + interval '2 years'
  );

  insert into public.email_jobs (
    contact_id, subscription_id, email_type, idempotency_key, encrypted_payload
  )
  values (
    subscription.contact_id,
    subscription.id,
    'subscriber_welcome',
    p_welcome_idempotency_key,
    p_welcome_payload
  );

  return 'confirmed';
end;
$$;

create or replace function public.unsubscribe_subscription(p_token_hash text)
returns text
language plpgsql
security invoker
set search_path = public
as $$
declare
  token public.verification_tokens%rowtype;
  subscription public.subscriptions%rowtype;
begin
  select * into token
  from public.verification_tokens
  where token_hash = p_token_hash
    and purpose = 'unsubscribe'
  for update;

  if token.id is null or token.revoked_at is not null or token.expires_at <= now() then
    return 'invalid';
  end if;

  select * into subscription
  from public.subscriptions
  where id = token.subscription_id
  for update;

  if subscription.status = 'unsubscribed' then
    return 'already_unsubscribed';
  end if;

  update public.verification_tokens set used_at = coalesce(used_at, now()) where id = token.id;

  update public.subscriptions
  set status = 'unsubscribed',
      unsubscribed_at = now()
  where id = subscription.id;

  insert into public.consent_events (
    contact_id, subscription_id, event_type, consent_version, source_page
  )
  values (
    subscription.contact_id,
    subscription.id,
    'subscription_cancelled',
    subscription.consent_version,
    '/subscribe/unsubscribe'
  );

  update public.email_jobs
  set status = 'cancelled', encrypted_payload = null
  where subscription_id = subscription.id
    and email_type in ('subscription_confirmation', 'subscriber_welcome')
    and status in ('pending', 'processing');

  return 'unsubscribed';
end;
$$;

create or replace function public.create_consulting_inquiry(
  p_email text,
  p_full_name text,
  p_company_name text,
  p_service text,
  p_description text,
  p_budget text,
  p_source_page text,
  p_source_article_id uuid,
  p_utm_source text,
  p_utm_medium text,
  p_utm_campaign text,
  p_idempotency_key text,
  p_notification_payload text,
  p_acknowledgment_payload text
)
returns jsonb
language plpgsql
security invoker
set search_path = public
as $$
declare
  name_parts text[];
  first_name text;
  last_name text;
  contact_id uuid;
  inquiry_id uuid;
begin
  if p_service not in (
    'reports-dashboards',
    'salesforce-administration',
    'flow-automation',
    'security-access-review',
    'general-inquiry'
  ) then
    raise exception 'invalid_service' using errcode = '22023';
  end if;

  name_parts := regexp_split_to_array(btrim(p_full_name), '\s+');
  first_name := name_parts[1];
  if array_length(name_parts, 1) > 1 then
    last_name := array_to_string(name_parts[2:array_length(name_parts, 1)], ' ');
  else
    last_name := null;
  end if;

  contact_id := public.find_or_create_contact(
    p_email, first_name, last_name, p_company_name, p_utm_source, p_utm_medium, p_utm_campaign
  );

  insert into public.consulting_inquiries (
    contact_id, submitted_name, submitted_company, service_interest, project_description,
    estimated_budget, source_page, source_article_id, utm_source, utm_medium, utm_campaign,
    idempotency_key
  )
  values (
    contact_id, btrim(p_full_name), nullif(btrim(coalesce(p_company_name, '')), ''),
    p_service, btrim(p_description), nullif(btrim(coalesce(p_budget, '')), ''),
    p_source_page, p_source_article_id, p_utm_source, p_utm_medium, p_utm_campaign,
    p_idempotency_key
  )
  on conflict (idempotency_key) do nothing
  returning id into inquiry_id;

  if inquiry_id is null then
    select id into inquiry_id from public.consulting_inquiries where idempotency_key = p_idempotency_key;
    return jsonb_build_object('id', inquiry_id, 'created', false, 'contact_id', contact_id);
  end if;

  insert into public.email_jobs (contact_id, inquiry_id, email_type, idempotency_key, encrypted_payload)
  values
    (contact_id, inquiry_id, 'consulting_inquiry_notification', 'notify:' || p_idempotency_key, p_notification_payload),
    (contact_id, inquiry_id, 'consulting_inquiry_acknowledgment', 'ack:' || p_idempotency_key, p_acknowledgment_payload);

  return jsonb_build_object('id', inquiry_id, 'created', true, 'contact_id', contact_id);
end;
$$;

create or replace function public.claim_email_jobs(p_limit integer)
returns setof public.email_jobs
language plpgsql
security invoker
set search_path = public
as $$
begin
  return query
  with candidate as (
    select job.id
    from public.email_jobs job
    where (
      (job.status = 'pending' and job.next_attempt_at <= now())
      or (job.status = 'processing' and job.locked_at < now() - interval '15 minutes')
    )
      and job.attempt_count < job.max_attempts
    order by job.next_attempt_at
    for update skip locked
    limit greatest(p_limit, 0)
  )
  update public.email_jobs job
  set status = 'processing',
      locked_at = now(),
      attempt_count = job.attempt_count + 1
  from candidate
  where job.id = candidate.id
  returning job.*;
end;
$$;

create or replace function public.complete_email_job(p_id uuid, p_provider_message_id text)
returns void
language plpgsql
security invoker
set search_path = public
as $$
begin
  update public.email_jobs
  set status = 'sent',
      sent_at = now(),
      provider_message_id = p_provider_message_id,
      encrypted_payload = null,
      locked_at = null,
      last_error_code = null
  where id = p_id
    and status = 'processing';
end;
$$;

create or replace function public.fail_email_job(p_id uuid, p_error_code text)
returns void
language plpgsql
security invoker
set search_path = public
as $$
declare
  job public.email_jobs%rowtype;
  delay_minutes integer;
begin
  select * into job from public.email_jobs where id = p_id for update;
  if job.id is null then
    return;
  end if;

  if p_error_code = 'ambiguous_outcome' or job.attempt_count >= job.max_attempts then
    update public.email_jobs
    set status = 'failed',
        last_error_code = left(coalesce(p_error_code, 'failed'), 80),
        locked_at = null,
        encrypted_payload = null
    where id = job.id;
    return;
  end if;

  delay_minutes := power(2, least(job.attempt_count, 6))::integer;
  update public.email_jobs
  set status = 'pending',
      last_error_code = left(coalesce(p_error_code, 'failed'), 80),
      locked_at = null,
      next_attempt_at = now() + make_interval(mins => delay_minutes)
  where id = job.id;
end;
$$;

create or replace function public.suppress_subscription(p_subscription_id uuid, p_event text)
returns void
language plpgsql
security invoker
set search_path = public
as $$
declare
  subscription public.subscriptions%rowtype;
  next_status text;
begin
  select * into subscription from public.subscriptions where id = p_subscription_id for update;
  if subscription.id is null or subscription.status in ('unsubscribed', 'suppressed', 'bounced') then
    return;
  end if;

  next_status := case when p_event = 'bounced' then 'bounced' else 'suppressed' end;

  update public.subscriptions
  set status = next_status,
      suppressed_at = now()
  where id = subscription.id;

  insert into public.consent_events (
    contact_id, subscription_id, event_type, consent_version, source_page
  )
  values (
    subscription.contact_id,
    subscription.id,
    'subscription_suppressed',
    subscription.consent_version,
    'resend-webhook'
  );

  update public.email_jobs
  set status = 'cancelled', encrypted_payload = null
  where subscription_id = subscription.id
    and email_type in ('subscription_confirmation', 'subscriber_welcome')
    and status in ('pending', 'processing');
end;
$$;
