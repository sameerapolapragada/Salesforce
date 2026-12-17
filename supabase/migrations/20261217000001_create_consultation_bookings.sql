create table public.consultation_bookings (
  id uuid primary key default gen_random_uuid(),
  contact_id uuid not null references public.contacts (id),
  inquiry_id uuid references public.consulting_inquiries (id),
  provider_booking_id text not null,
  full_name text not null,
  email text not null,
  service_interest text,
  meeting_start timestamptz,
  meeting_end timestamptz,
  meeting_url text,
  status text not null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint consultation_bookings_provider_key unique (provider_booking_id),
  constraint consultation_bookings_status_check check (status in ('scheduled', 'cancelled')),
  constraint consultation_bookings_name_not_blank check (length(btrim(full_name)) > 0),
  constraint consultation_bookings_meeting_url_check check (
    meeting_url is null or meeting_url ~ '^https://'
  )
);

create index consultation_bookings_contact_created_idx
  on public.consultation_bookings (contact_id, created_at desc);

create trigger consultation_bookings_updated_at
  before update on public.consultation_bookings
  for each row execute function public.set_updated_at();

create or replace function public.record_consultation_booking(
  p_provider_booking_id text,
  p_email text,
  p_full_name text,
  p_status text,
  p_meeting_start timestamptz,
  p_meeting_end timestamptz,
  p_meeting_url text,
  p_service_interest text
)
returns text
language plpgsql
security invoker
set search_path = public
as $$
declare
  name_parts text[];
  first_name text;
  last_name text;
  v_contact_id uuid;
  existing_status text;
begin
  if p_status not in ('scheduled', 'cancelled') or coalesce(btrim(p_provider_booking_id), '') = '' then
    raise exception 'invalid_booking' using errcode = '22023';
  end if;

  name_parts := regexp_split_to_array(btrim(p_full_name), '\s+');
  first_name := name_parts[1];
  if array_length(name_parts, 1) > 1 then
    last_name := array_to_string(name_parts[2:array_length(name_parts, 1)], ' ');
  else
    last_name := null;
  end if;

  v_contact_id := public.find_or_create_contact(p_email, first_name, last_name, null, 'calendly', null, null);

  select status into existing_status
  from public.consultation_bookings
  where provider_booking_id = p_provider_booking_id
  for update;

  if existing_status = 'cancelled' and p_status = 'scheduled' then
    return 'already_cancelled';
  end if;

  insert into public.consultation_bookings (
    contact_id,
    provider_booking_id,
    full_name,
    email,
    service_interest,
    meeting_start,
    meeting_end,
    meeting_url,
    status
  )
  values (
    v_contact_id,
    p_provider_booking_id,
    btrim(p_full_name),
    lower(btrim(p_email)),
    nullif(btrim(coalesce(p_service_interest, '')), ''),
    p_meeting_start,
    p_meeting_end,
    nullif(btrim(coalesce(p_meeting_url, '')), ''),
    p_status
  )
  on conflict (provider_booking_id) do update
  set full_name = excluded.full_name,
      email = excluded.email,
      service_interest = coalesce(excluded.service_interest, public.consultation_bookings.service_interest),
      meeting_start = coalesce(excluded.meeting_start, public.consultation_bookings.meeting_start),
      meeting_end = coalesce(excluded.meeting_end, public.consultation_bookings.meeting_end),
      meeting_url = coalesce(excluded.meeting_url, public.consultation_bookings.meeting_url),
      status = excluded.status;

  return p_status;
end;
$$;

alter table public.consultation_bookings enable row level security;

revoke all on table public.consultation_bookings from public, anon, authenticated;
revoke all on function public.record_consultation_booking(text, text, text, text, timestamptz, timestamptz, text, text) from public, anon, authenticated;
grant execute on function public.record_consultation_booking(text, text, text, text, timestamptz, timestamptz, text, text) to service_role;
