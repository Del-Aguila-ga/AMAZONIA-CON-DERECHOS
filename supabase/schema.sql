-- ============================================================================
-- AMAZONÍA LORETANA CON DERECHOS — ESQUEMA CENTRALIZADO EN SUPABASE
-- Ejecuta este script una sola vez en: Supabase -> SQL Editor -> New Query -> Run
-- ============================================================================

-- 1. Tabla centralizada para sincronizar toda la plataforma e Intranet en tiempo real
create table if not exists public.cms_store (
  key text primary key,
  data jsonb not null default '[]'::jsonb,
  updated_at timestamptz not null default now()
);

-- 2. Trigger para actualizar automáticamente la fecha de modificación
create or replace function public.set_cms_store_updated_at()
returns trigger
language plpgsql
set search_path = ''
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

drop trigger if exists trg_cms_store_updated_at on public.cms_store;
create trigger trg_cms_store_updated_at
before update on public.cms_store
for each row
execute function public.set_cms_store_updated_at();

grant usage on schema public to anon, authenticated;
grant select, insert, update on public.cms_store to anon, authenticated;

-- 3. Habilitar Row Level Security (RLS) y políticas de acceso para la web pública + Intranet
alter table public.cms_store enable row level security;

drop policy if exists "Lectura publica cms_store" on public.cms_store;
create policy "Lectura publica cms_store"
  on public.cms_store
  for select
  to anon, authenticated
  using (true);

drop policy if exists "Escritura cms_store" on public.cms_store;
create policy "Escritura cms_store"
  on public.cms_store
  for insert
  to anon, authenticated
  with check (true);

drop policy if exists "Actualizacion cms_store" on public.cms_store;
create policy "Actualizacion cms_store"
  on public.cms_store
  for update
  to anon, authenticated
  using (true)
  with check (true);

-- 4. Habilitar sincronización en tiempo real (Realtime) entre todos los dispositivos
do $$
begin
  if not exists (
    select 1
    from pg_publication_tables
    where pubname = 'supabase_realtime'
      and schemaname = 'public'
      and tablename = 'cms_store'
  ) then
    alter publication supabase_realtime add table public.cms_store;
  end if;
end $$;
