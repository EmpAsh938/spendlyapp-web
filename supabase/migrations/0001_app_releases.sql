-- Spendly website: admin users, app releases, and storage bucket
-- Run this in the Supabase SQL Editor (or with the Supabase CLI).

-- 1. Admin users --------------------------------------------------------------
create table if not exists public.admin_users (
  user_id uuid primary key references auth.users (id) on delete cascade,
  email text,
  created_at timestamptz not null default now()
);

alter table public.admin_users enable row level security;

drop policy if exists "Admins can read own record" on public.admin_users;
create policy "Admins can read own record"
  on public.admin_users
  for select
  to authenticated
  using (user_id = auth.uid());

-- Helper used by table and storage policies.
create or replace function public.is_admin()
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (
    select 1 from public.admin_users where user_id = auth.uid()
  );
$$;

revoke all on function public.is_admin() from public;
grant execute on function public.is_admin() to authenticated;

-- 2. App releases -------------------------------------------------------------
create table if not exists public.app_releases (
  id uuid primary key default gen_random_uuid(),
  platform text not null check (platform in ('android', 'ios', 'web', 'other')),
  version_name text not null,
  build_number text not null,
  title text not null,
  release_notes text not null,
  min_os_version text,
  release_date date not null,
  file_path text,
  file_name text,
  file_size bigint,
  checksum text,
  external_url text,
  is_published boolean not null default false,
  is_latest boolean not null default false,
  download_count integer not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists app_releases_platform_idx on public.app_releases (platform);
create index if not exists app_releases_is_published_idx on public.app_releases (is_published);
create index if not exists app_releases_release_date_idx on public.app_releases (release_date desc);
create index if not exists app_releases_is_latest_idx on public.app_releases (is_latest);

create or replace function public.set_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

drop trigger if exists set_app_releases_updated_at on public.app_releases;
create trigger set_app_releases_updated_at
  before update on public.app_releases
  for each row execute function public.set_updated_at();

alter table public.app_releases enable row level security;

drop policy if exists "Public can read published releases" on public.app_releases;
create policy "Public can read published releases"
  on public.app_releases
  for select
  to anon, authenticated
  using (is_published = true);

drop policy if exists "Admins can read all releases" on public.app_releases;
create policy "Admins can read all releases"
  on public.app_releases
  for select
  to authenticated
  using (public.is_admin());

drop policy if exists "Admins can insert releases" on public.app_releases;
create policy "Admins can insert releases"
  on public.app_releases
  for insert
  to authenticated
  with check (public.is_admin());

drop policy if exists "Admins can update releases" on public.app_releases;
create policy "Admins can update releases"
  on public.app_releases
  for update
  to authenticated
  using (public.is_admin())
  with check (public.is_admin());

drop policy if exists "Admins can delete releases" on public.app_releases;
create policy "Admins can delete releases"
  on public.app_releases
  for delete
  to authenticated
  using (public.is_admin());

-- Download counter. Only the server route (service role) calls this.
create or replace function public.increment_release_downloads(release_id uuid)
returns void
language sql
security definer
set search_path = public
as $$
  update public.app_releases
  set download_count = download_count + 1
  where id = release_id and is_published = true;
$$;

revoke all on function public.increment_release_downloads(uuid) from public;
grant execute on function public.increment_release_downloads(uuid) to service_role;

-- 3. Storage bucket -----------------------------------------------------------
-- Private bucket. Public downloads go through /api/download/[id], which creates
-- a short-lived signed link after counting the download.
insert into storage.buckets (id, name, public)
values ('app-releases', 'app-releases', false)
on conflict (id) do nothing;

drop policy if exists "Admins can upload release files" on storage.objects;
create policy "Admins can upload release files"
  on storage.objects
  for insert
  to authenticated
  with check (bucket_id = 'app-releases' and public.is_admin());

drop policy if exists "Admins can update release files" on storage.objects;
create policy "Admins can update release files"
  on storage.objects
  for update
  to authenticated
  using (bucket_id = 'app-releases' and public.is_admin())
  with check (bucket_id = 'app-releases' and public.is_admin());

drop policy if exists "Admins can delete release files" on storage.objects;
create policy "Admins can delete release files"
  on storage.objects
  for delete
  to authenticated
  using (bucket_id = 'app-releases' and public.is_admin());

-- 4. Create your first admin --------------------------------------------------
-- 1. Add the user in Supabase Dashboard > Authentication > Users (email + password).
-- 2. Run this once with your admin email:
--
-- insert into public.admin_users (user_id, email)
-- select id, email from auth.users where email = 'you@example.com'
-- on conflict (user_id) do nothing;
