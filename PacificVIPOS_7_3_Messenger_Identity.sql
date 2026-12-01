-- Pacific VIP OS 7.3 — Configuração de identidade do mensageiro
-- Projeto Supabase: Lima Redator
-- Migração idempotente aplicada em 01/12/2026.
-- A política antiga de leitura geral foi removida para respeitar discoverable.

begin;

alter table public.pv_profiles
  add column if not exists display_name text,
  add column if not exists handle text,
  add column if not exists discoverable boolean not null default true;

update public.pv_profiles
set display_name = coalesce(nullif(trim(display_name),''), nullif(trim(username),''), 'Usuário'),
    handle = coalesce(
      nullif(trim(handle),''),
      (case
        when left(regexp_replace(lower(coalesce(username,'user')), '[^a-z0-9_]', '', 'g'), 15) = ''
        then 'user'
        else left(regexp_replace(lower(coalesce(username,'user')), '[^a-z0-9_]', '', 'g'), 15)
      end) || '_' || right(replace(id::text,'-',''),6)
    )
where display_name is null or trim(display_name)='' or handle is null or trim(handle)='';

alter table public.pv_profiles
  alter column display_name set default 'Usuário',
  alter column display_name set not null,
  alter column handle set not null;

create unique index if not exists pv_profiles_handle_lower_unique
  on public.pv_profiles (lower(handle));
create index if not exists pv_profiles_discoverable_handle
  on public.pv_profiles (discoverable, lower(handle));

alter table public.pv_profiles drop constraint if exists pv_profiles_handle_format;
alter table public.pv_profiles add constraint pv_profiles_handle_format
  check (handle ~ '^[a-z0-9_]{3,24}$');

drop policy if exists "pv profiles readable by authenticated" on public.pv_profiles;
drop policy if exists pv_profiles_identity_select on public.pv_profiles;
create policy pv_profiles_identity_select on public.pv_profiles
  for select to authenticated
  using (id = auth.uid() or discoverable = true);

drop policy if exists pv_profiles_identity_update on public.pv_profiles;
create policy pv_profiles_identity_update on public.pv_profiles
  for update to authenticated
  using (id = auth.uid()) with check (id = auth.uid());

drop policy if exists pv_profiles_identity_insert on public.pv_profiles;
create policy pv_profiles_identity_insert on public.pv_profiles
  for insert to authenticated with check (id = auth.uid());

commit;
