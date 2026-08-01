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

## Outstanding

Known and deliberately not addressed:

1. **The admin panel is insecure.** `app/admin/page.tsx` compares its password
   in the browser and keeps a Paystack **secret key** in `localStorage`, where
   any XSS can read it. Needs a server-side redesign before real use.
2. **NFC is untested on hardware.** The code paths are complete but no physical
   tag has been written.
3. **The signup flow has not been exercised end to end** through the real form.
4. `user_pages` is dead weight and can probably be dropped.
5. Several dashboard pages (analytics, menu, social, design) still render
   placeholder data.
