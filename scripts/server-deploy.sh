#!/bin/bash
# Pulls the latest CI-built bundle onto the WhoGoHost server and restarts the app.
#
# Run it over SSH, or from DirectAdmin -> Terminal:
#   bash ~/thispath/scripts/server-deploy.sh
#
# The bundle is built by .github/workflows/deploy-bundle.yml and published as a
# public GitHub Release asset, so no credentials are needed to fetch it.

set -euo pipefail

REPO="Kingsley-Katchy/THISPATH"
APP="/home/thiscorp/thispath"
URL="https://github.com/${REPO}/releases/latest/download/thispath-deploy.tar.gz"

TMP="$(mktemp -d)"
trap 'rm -rf "$TMP"' EXIT

echo "Fetching bundle..."
curl -fsSL -o "$TMP/bundle.tar.gz" "$URL"

# Refuse to wipe a working deploy if we got an error page instead of a tarball.
if ! tar -tzf "$TMP/bundle.tar.gz" >/dev/null 2>&1; then
  echo "Downloaded file is not a valid tar.gz. Aborting; nothing was changed."
  exit 1
fi
if ! tar -tzf "$TMP/bundle.tar.gz" | grep -q '^\./server\.js$'; then
  echo "Bundle has no server.js at its root. Aborting; nothing was changed."
  exit 1
fi

# Keep a rollback copy of the current release.
if [ -f "$APP/server.js" ]; then
  echo "Backing up current release..."
  rm -rf "$APP.prev"
  mkdir -p "$APP.prev"
  for item in .next node_modules public server.js package.json; do
    [ -e "$APP/$item" ] && cp -a "$APP/$item" "$APP.prev/" || true
  done
fi

echo "Replacing application files..."
# tmp/ is left alone: Passenger uses tmp/restart.txt as its restart trigger.
rm -rf "$APP/.next" "$APP/node_modules" "$APP/public" \
       "$APP/server.js" "$APP/package.json" "$APP/DEPLOY-README.txt"

tar -xzf "$TMP/bundle.tar.gz" -C "$APP"

echo "Restarting Passenger..."
mkdir -p "$APP/tmp"
touch "$APP/tmp/restart.txt"

echo
echo "Deployed BUILD_ID: $(cat "$APP/.next/BUILD_ID" 2>/dev/null || echo unknown)"
echo "Rollback available at: $APP.prev"
echo
echo "Verifying..."
sleep 5
code="$(curl -s -o /dev/null -w '%{http_code}' https://thiscorp.ng/)"
echo "https://thiscorp.ng/ -> $code"
if [ "$code" != "200" ]; then
  echo "Site is not returning 200. Check the Passenger log before walking away."
  exit 1
fi
echo "Done."
