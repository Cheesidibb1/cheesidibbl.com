#!/usr/bin/env bash
# Runs ON THE SERVER (called by `npm run deploy`, or run it by hand).
# Pulls the latest code, installs deps, builds, and reloads the process with
# zero-downtime-ish behaviour: the old build keeps serving until the new one is ready.
set -euo pipefail

BRANCH="${1:-master}"
cd "$(dirname "$0")/.."

echo "==> Fetching $BRANCH"
git fetch origin "$BRANCH"
git reset --hard "origin/$BRANCH"

echo "==> Installing dependencies"
npm ci --no-audit --no-fund

echo "==> Building"
npm run build

echo "==> Reloading"
if command -v pm2 >/dev/null 2>&1; then
  pm2 startOrReload ecosystem.config.cjs --update-env
  pm2 save >/dev/null
else
  echo "pm2 not found; install with: npm i -g pm2   (or restart your service manually)"
  exit 1
fi

echo "==> Done"
