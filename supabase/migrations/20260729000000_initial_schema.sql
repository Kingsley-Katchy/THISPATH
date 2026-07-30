-- Initial schema for thiscorp-website.
-- Reconstructed from the TypeScript types in lib/supabase.ts.

-- ---------------------------------------------------------------------------
-- Shared helpers
-- ---------------------------------------------------------------------------

create or replace function public.set_updated_at()
returns trigger
language plpgsql
set search_path = ''
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

-- ---------------------------------------------------------------------------
-- user_profiles
-- ---------------------------------------------------------------------------

create table public.user_profiles (
  id            uuid primary key default gen_random_uuid(),
  user_id       uuid not null unique references auth.users (id) on delete cascade,
  business_name text not null default '',
  industry      text not null default '',
  address       text not null default '',
  phone         text not null default '',
  avatar_url    text,
  created_at    timestamptz not null default now(),
  updated_at    timestamptz not null default now()
);

create index user_profiles_user_id_idx on public.user_profiles (user_id);

create trigger user_profiles_set_updated_at
  before update on public.user_profiles
  for each row execute function public.set_updated_at();

alter table public.user_profiles enable row level security;

create policy "Users read own profile"
  on public.user_profiles for select
  using (auth.uid() = user_id);

create policy "Users update own profile"
  on public.user_profiles for update
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);

-- INSERT is handled by the handle_new_user trigger below, which runs as
-- security definer. No client-side insert policy is granted on purpose.

-- ---------------------------------------------------------------------------
-- card_orders
-- ---------------------------------------------------------------------------

create type public.order_status as enum ('pending', 'processing', 'completed', 'cancelled');

create table public.card_orders (
  id         uuid primary key default gen_random_uuid(),
  user_id    uuid not null references auth.users (id) on delete cascade,
  product    text not null,
  quantity   integer not null check (quantity > 0),
  unit_price numeric(12, 2) not null check (unit_price >= 0),
  subtotal   numeric(12, 2) not null check (subtotal >= 0),
  tax        numeric(12, 2) not null default 0 check (tax >= 0),
  total      numeric(12, 2) not null check (total >= 0),
  status     public.order_status not null default 'pending',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index card_orders_user_id_created_at_idx
  on public.card_orders (user_id, created_at desc);

create trigger card_orders_set_updated_at
  before update on public.card_orders
  for each row execute function public.set_updated_at();

alter table public.card_orders enable row level security;

create policy "Users read own orders"
  on public.card_orders for select
  using (auth.uid() = user_id);

create policy "Users create own orders"
  on public.card_orders for insert
  with check (auth.uid() = user_id);

-- Orders are deliberately immutable and undeletable from the client. Status
-- transitions belong to a trusted server context (service role / edge function).

-- ---------------------------------------------------------------------------
-- user_pages
-- ---------------------------------------------------------------------------

create table public.user_pages (
  id         uuid primary key default gen_random_uuid(),
  user_id    uuid not null references auth.users (id) on delete cascade,
  title      text not null,
  slug       text not null,
  content    text not null default '',
  published  boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (user_id, slug)
);

create index user_pages_published_slug_idx
  on public.user_pages (slug) where published;

create trigger user_pages_set_updated_at
  before update on public.user_pages
  for each row execute function public.set_updated_at();

alter table public.user_pages enable row level security;

create policy "Users read own pages"
  on public.user_pages for select
  using (auth.uid() = user_id);

create policy "Anyone reads published pages"
  on public.user_pages for select
  to anon, authenticated
  using (published);

create policy "Users create own pages"
  on public.user_pages for insert
  with check (auth.uid() = user_id);

create policy "Users update own pages"
  on public.user_pages for update
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);

create policy "Users delete own pages"
  on public.user_pages for delete
  using (auth.uid() = user_id);

-- ---------------------------------------------------------------------------
-- Profile provisioning
--
-- Creating the profile from the browser after signUp() leaves an orphaned auth
-- user whenever the second call fails, and needs an INSERT policy loose enough
-- to be abused. Provision it from a trigger instead, reading the signup values
-- out of raw_user_meta_data.
-- ---------------------------------------------------------------------------

create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  insert into public.user_profiles (user_id, business_name, industry, address, phone)
  values (
    new.id,
    coalesce(new.raw_user_meta_data ->> 'business_name', ''),
    coalesce(new.raw_user_meta_data ->> 'industry', ''),
    coalesce(new.raw_user_meta_data ->> 'address', ''),
    coalesce(new.raw_user_meta_data ->> 'phone', '')
  )
  on conflict (user_id) do nothing;
  return new;
end;
$$;

create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();

-- Both of the above are trigger-only functions. Nothing should be able to
-- invoke them directly over /rest/v1/rpc; triggers fire regardless of grants.
revoke all on function public.set_updated_at() from public, anon, authenticated;
revoke all on function public.handle_new_user() from public, anon, authenticated;
