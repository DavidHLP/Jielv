#!/usr/bin/env bash
set -euo pipefail

fixture=$(cd -- "$(dirname -- "${BASH_SOURCE[0]}")" && pwd -P)
"$fixture/prepare.sh" "$@"
cd -- "$fixture"

node --version
npm --version
if [[ -f package-lock.json ]]; then
  npm ci --include=dev --engine-strict --no-audit --no-fund
else
  npm install --include=dev --engine-strict --no-audit --no-fund
fi

failed=()
for gate in check:react check:vue check:angular check:svelte build:tailwind; do
  if ! npm run "$gate"; then
    failed+=("$gate")
  fi
done
if (( ${#failed[@]} > 0 )); then
  printf 'Failed gates: %s\n' "${failed[*]}" >&2
  exit 1
fi

npm run build:bundle
printf 'Static site: %s/dist\n' "$fixture"
