create or replace function public.record_email_event(
  p_provider_event_id text,
  p_provider_message_id text,
  p_email text,
  p_event_type text,
  p_occurred_at timestamptz,
  p_action text
)
returns text
language plpgsql
security invoker
set search_path = public
as $$
declare
  inserted_id uuid;
  v_contact_id uuid;
  v_subscription_id uuid;
  v_inquiry_id uuid;
  v_email_type text;
  subscription public.subscriptions%rowtype;
  normalized text;
begin
  if p_event_type not in ('sent', 'delivered', 'bounced', 'complained', 'failed', 'unsubscribed') then
    return 'ignored';
  end if;

  insert into public.email_events (
    provider_event_id,
    provider_message_id,
    email_type,
    event_type,
    occurred_at
  )
  values (
    p_provider_event_id,
    nullif(p_provider_message_id, ''),
    null,
    p_event_type,
    coalesce(p_occurred_at, now())
  )
  on conflict (provider_event_id) do nothing
  returning id into inserted_id;

  if inserted_id is null then
    return 'duplicate';
  end if;

  normalized := lower(btrim(coalesce(p_email, '')));

  if p_provider_message_id is not null and p_provider_message_id <> '' then
    select job.contact_id, job.subscription_id, job.inquiry_id, job.email_type
    into v_contact_id, v_subscription_id, v_inquiry_id, v_email_type
    from public.email_jobs job
    where job.provider_message_id = p_provider_message_id
    order by job.created_at desc
    limit 1;
  end if;

  if v_contact_id is null and normalized <> '' then
    select id into v_contact_id from public.contacts where email = normalized;
  end if;

  if v_subscription_id is null and v_contact_id is not null then
    select id into v_subscription_id from public.subscriptions where contact_id = v_contact_id;
  end if;

  update public.email_events
  set contact_id = v_contact_id,
      subscription_id = v_subscription_id,
      inquiry_id = v_inquiry_id,
      email_type = v_email_type
  where id = inserted_id;

  if v_subscription_id is null or p_action not in ('bounce', 'complaint', 'unsubscribe') then
    return 'recorded';
  end if;

  select * into subscription from public.subscriptions where id = v_subscription_id for update;

  if p_action = 'unsubscribe' then
    if subscription.status in ('pending', 'active') then
      update public.subscriptions
      set status = 'unsubscribed', unsubscribed_at = now()
      where id = subscription.id;

      insert into public.consent_events (
        contact_id, subscription_id, event_type, consent_version, source_page
      )
      values (
        subscription.contact_id, subscription.id, 'subscription_cancelled',
        subscription.consent_version, 'resend-webhook'
      );
    end if;
    return 'recorded';
  end if;

  if subscription.status in ('bounced', 'suppressed') then
    return 'recorded';
  end if;

  update public.subscriptions
  set status = case when p_action = 'bounce' then 'bounced' else 'suppressed' end,
      suppressed_at = now()
  where id = subscription.id;

  insert into public.consent_events (
    contact_id, subscription_id, event_type, consent_version, source_page
  )
  values (
    subscription.contact_id, subscription.id, 'subscription_suppressed',
    subscription.consent_version, 'resend-webhook'
  );

  update public.email_jobs
  set status = 'cancelled', encrypted_payload = null
  where subscription_id = subscription.id
    and email_type in ('subscription_confirmation', 'subscriber_welcome')
    and status in ('pending', 'processing');

  return 'recorded';
end;
$$;

revoke all on function public.record_email_event(text, text, text, text, timestamptz, text) from public, anon, authenticated;
grant execute on function public.record_email_event(text, text, text, text, timestamptz, text) to service_role;

create or replace function public.lookup_confirmation_recipient(p_token_hash text)
returns table(email text, first_name text)
language sql
security invoker
stable
set search_path = public
as $$
  select contacts.email, coalesce(contacts.first_name, '')
  from public.verification_tokens tokens
  join public.subscriptions subscriptions on subscriptions.id = tokens.subscription_id
  join public.contacts contacts on contacts.id = subscriptions.contact_id
  where tokens.token_hash = p_token_hash
    and tokens.purpose = 'confirm_subscription'
    and tokens.used_at is null
    and tokens.revoked_at is null
    and tokens.expires_at > now()
    and subscriptions.status in ('pending', 'unsubscribed');
$$;

create or replace function public.lookup_unsubscribe_recipient(p_token_hash text)
returns text
language sql
security invoker
stable
set search_path = public
as $$
  select contacts.email
  from public.verification_tokens tokens
  join public.subscriptions subscriptions on subscriptions.id = tokens.subscription_id
  join public.contacts contacts on contacts.id = subscriptions.contact_id
  where tokens.token_hash = p_token_hash
    and tokens.purpose = 'unsubscribe'
    and tokens.revoked_at is null
    and tokens.expires_at > now();
$$;

revoke all on function public.lookup_confirmation_recipient(text) from public, anon, authenticated;
revoke all on function public.lookup_unsubscribe_recipient(text) from public, anon, authenticated;
grant execute on function public.lookup_confirmation_recipient(text) to service_role;
grant execute on function public.lookup_unsubscribe_recipient(text) to service_role;
