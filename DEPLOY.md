# Deploying to cPanel (Whogohost) with Setup Node.js App

This app cannot be hosted as static files. Two routes — `/[...slug]` and
`/profile/[username]` — resolve a username against Supabase on every request,
so a live Node process is required.

## Requirements

- Node **20.9 or newer** in the Setup Node.js App version dropdown. Next 16 will
  not start on Node 18.
- Ability to upload a folder (File Manager or SFTP).

If the Node version dropdown only offers 18 or lower, stop here — this will not
run, and no configuration works around it.

## Build locally, upload the result

Do **not** build on the server. Shared plans usually cap memory below what
`next build` needs, and installing full dependencies there risks exceeding the
inode (file count) quota.

```bash
npm run build:deploy
```

That produces `.next/standalone` — roughly 40 MB and ~1,700 files, versus the
~30,000 a full `node_modules` would add.

> `NEXT_PUBLIC_*` values are compiled into the bundle **at build time**, so
> `.env.local` must hold the production Supabase URL and key when you run this.
> Setting them in cPanel afterwards has no effect.
>
> `NEXT_PUBLIC_SITE_URL` must be the live origin (`https://thiscorp.ng`). It is
> the base for canonical and Open Graph URLs; if it still says localhost, every
> shared profile link will preview incorrectly.

## Upload

Upload **the contents of `.next/standalone`** (not the folder itself) into your
application root — for example `/home/<user>/thispath`.

Keep this out of `public_html`. Passenger serves the app; anything readable
under `public_html` is served as plain files, which would expose the source.

## Configure Setup Node.js App

| Field | Value |
| --- | --- |
| Node.js version | 20.9+ |
| Application mode | Production |
| Application root | `thispath` (wherever you uploaded) |
| Application URL | your domain or subdomain |
| Application startup file | `server.js` |

Then **Restart**. Do not click *Run NPM Install* — dependencies are already
bundled, and installing again pulls dev dependencies you do not need.

## After deploying

1. **Enable HTTPS** (AutoSSL in cPanel). Web NFC only works in a secure context;
   over plain HTTP the card writer reports as unsupported and falls back to
   copying the link.
2. In Supabase → Authentication → URL Configuration, set **Site URL** to your
   live domain, otherwise auth redirects point at localhost.

## Redeploying

Rebuild locally and re-upload. There is no build step on the server.

## Troubleshooting

**503 / "We're sorry, something went wrong"** — Passenger could not start the
app. Check `stderr.log` in the application root. Most often the Node version is
too old, or `server.js` is not directly in the application root.

**Pages load with no styling** — `.next/static` did not upload. `npm run
build:deploy` copies it into the bundle; confirm `.next/static` exists inside
the uploaded folder.

**Profile pages 404 for a real user** — expected unless the profile is
published. Publishing is a toggle in Dashboard → Link in Bio.

**Profile pages error, other pages fine** — the Supabase URL or key was missing
or wrong at build time. Fix `.env.local`, rebuild, re-upload.
