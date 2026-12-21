#!/usr/bin/env bash
set -euo pipefail

lockfile="package-lock.json"
backup_lockfile="$(mktemp)"
normalized_lockfile="$(mktemp)"

cp "$lockfile" "$backup_lockfile"
restore_lockfile() {
  cp "$backup_lockfile" "$lockfile"
  rm -f "$backup_lockfile" "$normalized_lockfile"
}
trap restore_lockfile EXIT

sed 's#http://package-firewall\.replit\.internal/npm/#https://registry.npmjs.org/#g' \
  "$lockfile" > "$normalized_lockfile"
cp "$normalized_lockfile" "$lockfile"

if grep -qF "package-firewall.replit.internal" "$lockfile"; then
  echo "Vercel install still contains a Replit-only package URL." >&2
  exit 1
fi

npm ci --no-audit --no-fund --registry=https://registry.npmjs.org/
