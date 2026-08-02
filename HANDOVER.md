# Handover

State of the project as of this branch (`feat/supabase-and-ui-overhaul`).
Read this before touching anything.

## What this is

A link-in-bio product with NFC cards. A user claims a handle, adds links, and
publishes; visitors reach the page at `/@handle`, either by URL or by tapping a
programmed NFC card.

Live domain: `thiscorp.ng` (deploy in progress — see *Deployment* below).

## Running it

```bash
npm install
cp .env.local.example .env.local   # then fill in the real values
npm run dev
```

`.env.local` is gitignored and holds three values:

| Variable | Notes |
| --- | --- |
| `NEXT_PUBLIC_SUPABASE_URL` | Supabase project URL |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Publishable key. Safe in the client — RLS is what protects data |
| `NEXT_PUBLIC_SITE_URL` | Public origin, no trailing slash. Base for canonical/OG URLs |

Ask the project owner for the values. **All three are compiled into the bundle
at build time**, not read at runtime — changing them on the server does nothing,
you must rebuild.

## Database

Supabase. Schema lives in `supabase/migrations/` and is the source of truth —
the repo previously had none, and the schema had to be reconstructed from the
TypeScript types.

| Table | Purpose |
| --- | --- |
| `user_profiles` | One per auth user. Holds handle, bio, colours, `is_published` |
| `profile_links` | Ordered links per user |
| `card_orders` | NFC card orders |
| `user_pages` | Unused. Predates the link-in-bio model |

Things to know before changing any of it:

- **RLS is on everywhere and is load-bearing.** Visitors are anonymous; a
  profile is only readable when `is_published` is true and it has a username,
  and links are only readable when `active` and their parent profile is
  published. Verified end to end.
- **Profiles are created by a trigger**, `on_auth_user_created`, reading the
  signup fields out of `raw_user_meta_data`. There is deliberately no client
  INSERT policy on `user_profiles`.
- **Usernames are case-insensitively unique and reject reserved words.** Next
  resolves static routes before the `[...slug]` catch-all, so a user who
  claimed `login` would own an unreachable page.
- **`record_link_click` is `security definer` on purpose.** Anonymous visitors
  have no UPDATE grant. Supabase's advisor flags it as anon-executable — that is
  intended, and "fixing" it deletes click tracking.
- Never hand-insert into `auth.users`. Several token columns must be `''` rather
  than `NULL` or GoTrue fails login with *"Database error querying schema"*.

## Architecture notes

- **`/@handle` and `/profile/handle` render the same page** via
  `components/PublicProfile.tsx`. Both are server components so link previews
  and crawlers get real content; both declare `/@handle` as canonical.
- **Icons** are Iconify names (`mdi:*`) resolved by the `iconify-icon` web
  component, which caches to localStorage. Do not reintroduce emoji as icons.
- **Theming** is `data-theme` on `<html>`, with Tailwind's `darkMode` set to a
  selector to match. Colours come from CSS variables — do not hardcode hex in
  `tailwind.config.ts`, it decouples them from the theme.
- **NFC** (`lib/nfc.ts`) uses Web NFC, which exists only in Chromium on Android
  over HTTPS. The unsupported path is normal on desktop and shows a copy-link
  fallback.

## Deployment

See **[DEPLOY.md](DEPLOY.md)**. Summary: `npm run build:deploy` produces a
self-contained bundle in `.next/standalone` for cPanel + Passenger. The app has
request-time routes and **cannot** be exported as static files.

## Card linking, ordering & dashboard redesign

- **Physical cards** (`cards` table, `supabase/migrations/20260802000000_cards.sql`).
  A card has a 7-digit `code` and is minted unclaimed. Security-definer RPCs do
  all the writing: `claim_card`/`unlink_card` (a signed-in user links/releases a
  card), `generate_card_codes(n)` (admin-only batch mint, in the admin "Card
  Codes" tab), and `resolve_card_handle` (public). **Stable card URL:**
  `/c/<code>` (`app/c/[code]`) resolves the code to whatever handle the owner
  currently publishes and redirects to `/@handle`; unknown/unlinked/unpublished
  codes get a friendly "not linked yet" page. The card never has to be
  re-encoded when the owner renames their handle. Users link cards at
  `/dashboard/link-card`; `NfcWriter` there writes the stable `/c/<code>` URL.
  Note: `listMyCards` filters by `user_id` explicitly — an admin also satisfies
  the "read all cards" policy, so relying on RLS alone would list every card.
- **Card ordering moved into the dashboard** (`/dashboard/order-cards`), reads
  prices from `site_settings`, and now **records** into `card_orders` (so the
  Orders page is real). `/checkout` redirects here.
- **Dashboard redesign.** Labeled, grouped sidebar (`app/dashboard/layout.tsx`)
  with an identity header and an Admin link for admins. The Home page is a "your
  page" hub: avatar, handle, copy-link / open / native share, a **QR code**
  (generated in-browser via the `qrcode` dep, with download), publish badge, and
  real click stats. Removed the `business` placeholder page; the Orders page is
  now theme-aware. Demo credentials were removed from the login page.

## Recently addressed

- **Link reordering.** Drag-to-reorder (desktop) plus up/down buttons (keyboard
  and touch) on each link in the Link-in-Bio editor. Both persist `position` via
  `reorderLinks` in `lib/profile-links.ts`; the public page already sorts by it.
- **Profile photos.** `avatars` storage bucket (public read, owner-scoped writes
  keyed on `avatars/<uid>/…`). Upload UI lives in the Link-in-Bio customize
  panel (`lib/avatar.ts`); shown on the public page, dashboard preview, and
  top bar.
- **Admin panel is now server-authorised.** `app/admin` requires a Supabase
  session with `user_profiles.is_admin`; the browser password and the Paystack
  **secret key** are gone entirely. Card prices and the Paystack *public* key
  live in the `site_settings` singleton (readable by all, writable only by
  admins via RLS). `lib/config.ts` and the checkout read from it. Grant admin
  with `update user_profiles set is_admin = true where user_id = …`.
- **Dashboard data is real.** Home and Analytics aggregate `profile_links.clicks`
  instead of showing zeros. The orphaned fake-save pages (`social`, `menu`,
  `design`) were removed; `settings` is now in the sidebar and shows the real
  email.
- **Self-serve account deletion.** The `delete-account` edge function
  (`supabase/functions/delete-account`) removes the caller's auth user with the
  service role — scoped to their own JWT — cascading to profile and links and
  clearing their avatar. The Settings "Delete Account" button calls it, then
  signs out. `supabase/functions` is excluded from the app tsconfig (Deno, not
  Next). Deploying a change: redeploy the function via Supabase (MCP/CLI).

## Outstanding

Known and deliberately not addressed:

1. **NFC is untested on hardware.** The code paths are complete but no physical
   tag has been written.
2. `user_pages` is dead weight and can probably be dropped.
