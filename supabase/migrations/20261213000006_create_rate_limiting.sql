create table public.rate_limits (
  id uuid primary key default gen_random_uuid(),
  key_hash text not null,
  action text not null,
  window_start timestamptz not null,
  request_count integer not null default 0,
  expires_at timestamptz not null,
  constraint rate_limits_window_key unique (key_hash, action, window_start),
  constraint rate_limits_count_check check (request_count >= 0)
);

create index rate_limits_expires_at_idx on public.rate_limits (expires_at);

create or replace function public.consume_rate_limit(
  p_key_hash text,
  p_action text,
  p_limit integer,
  p_window_seconds integer
)
returns boolean
language plpgsql
security invoker
set search_path = public
as $$
declare
  window_start timestamptz;
  current_count integer;
begin
  if p_limit < 1 or p_window_seconds < 1 or p_key_hash is null or length(p_key_hash) < 16 then
    return false;
  end if;

  window_start := to_timestamp(
    floor(extract(epoch from now()) / p_window_seconds) * p_window_seconds
  );

  insert into public.rate_limits (key_hash, action, window_start, request_count, expires_at)
  values (p_key_hash, p_action, window_start, 1, window_start + make_interval(secs => p_window_seconds))
  on conflict (key_hash, action, window_start)
  do update set request_count = public.rate_limits.request_count + 1
  returning request_count into current_count;

  return current_count <= p_limit;
end;
$$;

create or replace function public.cleanup_rate_limits()
returns integer
language plpgsql
security invoker
set search_path = public
as $$
declare
  removed integer;
begin
  delete from public.rate_limits where expires_at < now();
  get diagnostics removed = row_count;
  return removed;
end;
$$;
