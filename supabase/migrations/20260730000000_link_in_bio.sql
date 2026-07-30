-- Link-in-bio surface.
--
-- user_pages (from the initial migration) models a generic titled page with a
-- content blob. The product is actually a list of ordered links plus profile
-- theming, so this adds the columns and table that shape.

-- ---------------------------------------------------------------------------
-- Profile: public handle + theming
-- ---------------------------------------------------------------------------

alter table public.user_profiles
  add column if not exists username      text,
  add column if not exists bio           text not null default '',
  add column if not exists profile_color text not null default '#FF6B6B',
  add column if not exists accent_color  text not null default '#4ECDC4',
  add column if not exists is_published  boolean not null default false;

-- Handles are case-insensitive and must not collide with real app routes,
-- because Next resolves static segments before the [...slug] catch-all — a user
-- who claimed "login" would own a profile nobody could ever reach.
create unique index if not exists user_profiles_username_key
  on public.user_profiles (lower(username));

alter table public.user_profiles
  drop constraint if exists user_profiles_username_format;

alter table public.user_profiles
  add constraint user_profiles_username_format check (
    username is null or (
      username ~ '^[a-z0-9_]{3,30}$'
      and lower(username) not in (
        'admin', 'api', 'app', 'auth', 'checkout', 'dashboard', 'login',
        'logout', 'profile', 'settings', 'signup', 'static', 'support', 'www'
      )
    )
  );

-- Visitors are anonymous, so published profiles need an explicit read policy.
drop policy if exists "Anyone reads published profiles" on public.user_profiles;
create policy "Anyone reads published profiles"
  on public.user_profiles for select
  to anon, authenticated
  using (is_published and username is not null);

-- ---------------------------------------------------------------------------
-- Links
-- ---------------------------------------------------------------------------

do $$
begin
  if not exists (select 1 from pg_type where typname = 'link_type') then
    create type public.link_type as enum ('link', 'email', 'phone', 'social');
  end if;
end
$$;

create table if not exists public.profile_links (
  id         uuid primary key default gen_random_uuid(),
  user_id    uuid not null references auth.users (id) on delete cascade,
  title      text not null check (length(trim(title)) between 1 and 80),
  url        text not null check (length(url) between 1 and 2048),
  icon       text not null default 'mdi:link',
  type       public.link_type not null default 'link',
  color      text not null default '#3B82F6',
  position   integer not null default 0,
  active     boolean not null default true,
  clicks     integer not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists profile_links_user_position_idx
  on public.profile_links (user_id, position);

drop trigger if exists profile_links_set_updated_at on public.profile_links;
create trigger profile_links_set_updated_at
  before update on public.profile_links
  for each row execute function public.set_updated_at();

alter table public.profile_links enable row level security;

drop policy if exists "Owners manage own links" on public.profile_links;
create policy "Owners manage own links"
  on public.profile_links for all
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);

-- Visitors see active links, but only on a profile its owner has published.
drop policy if exists "Anyone reads links on published profiles" on public.profile_links;
create policy "Anyone reads links on published profiles"
  on public.profile_links for select
  to anon, authenticated
  using (
    active
    and exists (
      select 1 from public.user_profiles p
      where p.user_id = profile_links.user_id
        and p.is_published
        and p.username is not null
    )
  );

-- ---------------------------------------------------------------------------
-- Click tracking
--
-- Visitors are anonymous and have no UPDATE grant, so the counter moves through
-- a security definer function that can only ever increment one column by one.
-- ---------------------------------------------------------------------------

create or replace function public.record_link_click(link_id uuid)
returns void
language plpgsql
security definer
set search_path = ''
as $$
begin
  update public.profile_links l
     set clicks = l.clicks + 1
   where l.id = link_id
     and l.active
     and exists (
       select 1 from public.user_profiles p
       where p.user_id = l.user_id and p.is_published
     );
end;
$$;

revoke all on function public.record_link_click(uuid) from public;
grant execute on function public.record_link_click(uuid) to anon, authenticated;
