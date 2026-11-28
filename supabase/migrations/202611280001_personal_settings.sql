-- Apply after the device connection migrations. No existing mood entries are changed.
begin;
create table if not exists public.happi_personal (
  user_id uuid not null references auth.users(id) on delete cascade,
  key text not null check (length(key) <= 507 and (key like 'reason:%' or key like 'visit:%')),
  value text not null check (length(value) between 1 and 500),
  active boolean not null default true,
  updated_at timestamptz not null default now(),
  primary key (user_id, key)
);
alter table public.happi_personal enable row level security;
revoke all on public.happi_personal from anon, authenticated;
grant select on public.happi_personal to authenticated;
create policy personal_read on public.happi_personal for select to authenticated
  using (user_id = (select public.happi_journal_owner()));
create or replace function public.happi_save_personal(p_items jsonb)
returns void language plpgsql security definer set search_path = '' as $$
declare journal_id uuid := public.happi_journal_owner(); item jsonb;
begin
  if journal_id is null or auth.uid() is null then raise exception 'Sign in to save settings.'; end if;
  if jsonb_typeof(p_items) <> 'array' or jsonb_array_length(p_items) > 10000 then raise exception 'Invalid settings.'; end if;
  for item in select * from jsonb_array_elements(p_items) loop
    insert into public.happi_personal(user_id,key,value,active,updated_at)
    values(journal_id,item->>'key',item->>'value',(item->>'active')::boolean,least((item->>'updated_at')::timestamptz,clock_timestamp()))
    on conflict(user_id,key) do update set value=excluded.value, active=excluded.active, updated_at=excluded.updated_at
      where excluded.updated_at > public.happi_personal.updated_at;
  end loop;
end $$;
revoke all on function public.happi_save_personal(jsonb) from public,anon;
grant execute on function public.happi_save_personal(jsonb) to authenticated;
notify pgrst, 'reload schema';
commit;
