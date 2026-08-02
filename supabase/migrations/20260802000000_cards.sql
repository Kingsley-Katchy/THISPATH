-- Physical NFC cards, identified by a short human-typeable code.
--
-- A card is manufactured with a 7-digit code printed/encoded on it and exists
-- in the DB before anyone owns it. A user "links" a card by typing its code;
-- from then on the stable URL /c/<code> resolves to whatever handle that user
-- currently publishes. The indirection is the point: the printed card never has
-- to change even if the owner renames their handle.

create table if not exists public.cards (
  id         uuid primary key default gen_random_uuid(),
  code       text not null unique check (code ~ '^[0-9]{7}$'),
  user_id    uuid references auth.users (id) on delete set null,
  claimed_at timestamptz,
  created_at timestamptz not null default now()
);

create index if not exists cards_user_id_idx on public.cards (user_id);

alter table public.cards enable row level security;

-- A user can see the cards they've linked (the dashboard lists them). Unlinked
-- cards are invisible to everyone; you can only act on one by knowing its code,
-- which is what claim_card() checks.
drop policy if exists "Users read own cards" on public.cards;
create policy "Users read own cards"
  on public.cards for select
  to authenticated
  using (auth.uid() = user_id);

-- Admins can see everything, for the code-generation/printing workflow.
drop policy if exists "Admins read all cards" on public.cards;
create policy "Admins read all cards"
  on public.cards for select
  to authenticated
  using (
    exists (select 1 from public.user_profiles p
            where p.user_id = auth.uid() and p.is_admin)
  );

-- No direct INSERT/UPDATE/DELETE policies: all writes go through the security
-- definer functions below, which enforce the rules (unclaimed-only, admin-only).

-- ---------------------------------------------------------------------------
-- claim_card: a signed-in user links an unclaimed card to themselves.
-- ---------------------------------------------------------------------------

create or replace function public.claim_card(p_code text)
returns text
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_uid   uuid := auth.uid();
  v_owner uuid;
begin
  if v_uid is null then
    raise exception 'You must be signed in to link a card.';
  end if;

  select user_id into v_owner from public.cards where code = p_code;

  if not found then
    raise exception 'That code was not found. Check the 7 digits on your card.';
  end if;

  if v_owner is not null then
    if v_owner = v_uid then
      raise exception 'You have already linked this card.';
    end if;
    raise exception 'That card is already linked to another account.';
  end if;

  update public.cards
     set user_id = v_uid, claimed_at = now()
   where code = p_code;

  return p_code;
end;
$$;

revoke all on function public.claim_card(text) from public;
grant execute on function public.claim_card(text) to authenticated;

-- ---------------------------------------------------------------------------
-- unlink_card: release a card the caller owns, so it can be re-linked.
-- ---------------------------------------------------------------------------

create or replace function public.unlink_card(p_code text)
returns void
language plpgsql
security definer
set search_path = ''
as $$
begin
  update public.cards
     set user_id = null, claimed_at = null
   where code = p_code and user_id = auth.uid();

  if not found then
    raise exception 'That card is not linked to your account.';
  end if;
end;
$$;

revoke all on function public.unlink_card(text) from public;
grant execute on function public.unlink_card(text) to authenticated;

-- ---------------------------------------------------------------------------
-- resolve_card_handle: the public /c/<code> route maps a card to a handle.
--
-- Returns the username only when the card is linked AND that profile is
-- published, so an unpublished or unlinked card never leaks a handle. Runs as
-- definer because anonymous visitors can't read the cards table directly.
-- ---------------------------------------------------------------------------

create or replace function public.resolve_card_handle(p_code text)
returns text
language sql
security definer
set search_path = ''
as $$
  select p.username
  from public.cards c
  join public.user_profiles p on p.user_id = c.user_id
  where c.code = p_code
    and p.is_published
    and p.username is not null;
$$;

revoke all on function public.resolve_card_handle(text) from public;
grant execute on function public.resolve_card_handle(text) to anon, authenticated;

-- ---------------------------------------------------------------------------
-- generate_card_codes: admins mint a batch of unclaimed codes to encode onto
-- physical stock. Returns the new codes so the panel can list/print them.
-- ---------------------------------------------------------------------------

create or replace function public.generate_card_codes(p_count integer)
returns setof text
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_code text;
  v_made integer := 0;
begin
  if not exists (select 1 from public.user_profiles p
                 where p.user_id = auth.uid() and p.is_admin) then
    raise exception 'Only admins can generate card codes.';
  end if;

  if p_count is null or p_count < 1 or p_count > 500 then
    raise exception 'Choose between 1 and 500 codes.';
  end if;

  while v_made < p_count loop
    -- 7 digits, zero-padded. Collisions are retried via the unique constraint.
    v_code := lpad((floor(random() * 10000000))::int::text, 7, '0');
    begin
      insert into public.cards (code) values (v_code);
      v_made := v_made + 1;
      return next v_code;
    exception when unique_violation then
      -- try another code
    end;
  end loop;
end;
$$;

revoke all on function public.generate_card_codes(integer) from public;
grant execute on function public.generate_card_codes(integer) to authenticated;
