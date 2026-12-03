#!/usr/bin/env bash
set -euo pipefail

if (( $# < 1 || $# > 2 )); then
  echo "Usage: $0 CHECKOUT [EXPECTED_FULL_SHA]" >&2
  exit 2
fi

checkout=$(cd -- "$1" && pwd -P)
fixture=$(cd -- "$(dirname -- "${BASH_SOURCE[0]}")" && pwd -P)
if [[ $(git -C "$checkout" rev-parse --show-toplevel) != "$checkout" ]]; then
  echo 'CHECKOUT must be the root of a Git working tree.' >&2
  exit 2
fi
if [[ $fixture == "$checkout" || $fixture == "$checkout/"* ]]; then
  echo 'Place the fixture outside the checkout.' >&2
  exit 2
fi

head=$(git -C "$checkout" rev-parse HEAD)
expected_head=${2-}
if (( $# == 2 )) && [[ $head != "$expected_head" ]]; then
  printf 'Expected checkout %s, found %s.\n' "$expected_head" "$head" >&2
  exit 1
fi

templates=()
for page in list detail form dashboard; do
  templates+=(
    "$page-page-template.tsx"
    "vue/$page-page-template.vue"
    "angular/$page-page-template.component.ts"
    "svelte/$page-page-template.svelte"
  )
done

cd -- "$fixture"
inputs=()
for template in "${templates[@]}"; do
  tracked_path=skills/jielv/templates/$template
  destination=src/$template
  mkdir -p -- "${destination%/*}"
  if [[ -n $expected_head ]]; then
    git -C "$checkout" cat-file blob "$head:$tracked_path" > "$destination"
  else
    input=$checkout/$tracked_path
    if [[ ! -f $input || -L $input ]]; then
      printf 'Expected a regular template file at %s.\n' "$tracked_path" >&2
      exit 1
    fi
    cp -- "$input" "$destination"
  fi
  inputs+=("$destination")
done

mode=working-tree
if [[ -n $expected_head ]]; then
  mode=commit
fi
printf 'HEAD=%s\nSOURCE=%s\n' "$head" "$mode" | tee input-commit.txt
sha256sum -- "${inputs[@]}" > template-inputs.sha256
sha256sum --check --status template-inputs.sha256
printf 'Copied and hashed %s templates.\n' "${#inputs[@]}"
