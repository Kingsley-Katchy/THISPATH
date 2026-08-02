-- Avatars storage, global site settings, and admin flag.
--
-- Three unrelated-looking pieces ship together because they're the schema half
-- of one release: profile photos, a server-owned settings store to replace the
-- old localStorage admin panel, and the role that panel checks.

-- ---------------------------------------------------------------------------
-- Admin flag
--
-- The admin panel used to "authenticate" by comparing a password in the
-- browser. Authorisation now hangs off this column, checked by RLS, so a
-- non-admin cannot write settings even by calling the REST API directly.
-- ---------------------------------------------------------------------------

alter table public.user_profiles
  add column if not exists is_admin boolean not null default false;

-- ---------------------------------------------------------------------------
-- Global site settings (single row)
--
-- Card prices and the Paystack *public* key. The secret key deliberately lives
-- nowhere the browser can read it — the checkout uses Paystack inline, which
-- only needs the public key; any server-side verification belongs in an edge
-- function reading an env var, never in this table.
-- ---------------------------------------------------------------------------

create table if not exists public.site_settings (
  id                  integer primary key default 1,
  card_prices         jsonb   not null default jsonb_build_object(
    'standard',   jsonb_build_object('name', 'Standard NFC Card', 'price', 25, 'description', 'Basic NFC card with digital identity'),
    'premium',    jsonb_build_object('name', 'Premium NFC Card',  'price', 50, 'description', 'Advanced features + custom branding'),
    'enterprise', jsonb_build_object('name', 'Enterprise Bundle', 'price', 100,'description', 'Bulk pricing + dedicated support')
  ),
  paystack_public_key text    not null default '',
  paystack_enabled    boolean not null default false,
  updated_at          timestamptz not null default now(),
  -- Enforce the singleton: there is exactly one settings row, id = 1.
  constraint site_settings_singleton check (id = 1)
);

insert into public.site_settings (id) values (1) on conflict (id) do nothing;

drop trigger if exists site_settings_set_updated_at on public.site_settings;
create trigger site_settings_set_updated_at
  before update on public.site_settings
  for each row execute function public.set_updated_at();

alter table public.site_settings enable row level security;

-- Prices and the public key have to be readable by the anonymous checkout.
drop policy if exists "Anyone reads site settings" on public.site_settings;
create policy "Anyone reads site settings"
  on public.site_settings for select
  to anon, authenticated
  using (true);

-- Only an admin may change them. No INSERT/DELETE policy: the single row exists
-- from this migration and is never created or removed from the client.
drop policy if exists "Admins update site settings" on public.site_settings;
create policy "Admins update site settings"
  on public.site_settings for update
  to authenticated
  using (
    exists (
      select 1 from public.user_profiles p
      where p.user_id = auth.uid() and p.is_admin
    )
  )
  with check (
    exists (
      select 1 from public.user_profiles p
      where p.user_id = auth.uid() and p.is_admin
    )
  );

-- ---------------------------------------------------------------------------
-- Avatars bucket
--
-- Public-read so the photo shows on an anonymous visitor's view of a profile.
-- Writes are scoped to a folder named after the owner's uid, so one user can
-- never overwrite another's avatar: avatars/<uid>/<file>.
-- ---------------------------------------------------------------------------

insert into storage.buckets (id, name, public)
values ('avatars', 'avatars', true)
on conflict (id) do nothing;

drop policy if exists "Public read avatars" on storage.objects;
create policy "Public read avatars"
  on storage.objects for select
  using (bucket_id = 'avatars');

drop policy if exists "Users upload own avatar" on storage.objects;
create policy "Users upload own avatar"
  on storage.objects for insert
  to authenticated
  with check (
    bucket_id = 'avatars'
    and (storage.foldername(name))[1] = auth.uid()::text
  );

drop policy if exists "Users update own avatar" on storage.objects;
create policy "Users update own avatar"
  on storage.objects for update
  to authenticated
  using (
    bucket_id = 'avatars'
    and (storage.foldername(name))[1] = auth.uid()::text
  );

drop policy if exists "Users delete own avatar" on storage.objects;
create policy "Users delete own avatar"
  on storage.objects for delete
  to authenticated
  using (
    bucket_id = 'avatars'
    and (storage.foldername(name))[1] = auth.uid()::text
  );
