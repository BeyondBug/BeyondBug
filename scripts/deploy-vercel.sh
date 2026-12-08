#!/usr/bin/env bash
set -euo pipefail

# Deploy this checkout to the existing project identified by the user's dashboard.
# Authentication stays in the official CLI; no token is written into this script.
beyondbug_root="$(cd -- "$(dirname -- "${BASH_SOURCE[0]}")/.." && pwd)"
cd "$beyondbug_root"
beyondbug_scope='netclub'
beyondbug_project='beyond-bug'
beyondbug_domain='https://beyond-bug.vercel.app'
beyondbug_cli=(npx --yes vercel@68.6.0)
beyondbug_local_build=false
case "${1:-}" in
  '') ;;
  --local-build) beyondbug_local_build=true ;;
  *) printf 'Usage: npm run deploy or npm run deploy:local\n' >&2; exit 2 ;;
esac
if (( $# > 1 )); then
  printf 'Unexpected deployment arguments.\n' >&2
  exit 2
fi

if [[ -n "${VERCEL_ORG_ID:-}" || -n "${VERCEL_PROJECT_ID:-}" ]]; then
  printf 'Clear VERCEL_ORG_ID and VERCEL_PROJECT_ID overrides before deploying to the named project.\n' >&2
  exit 1
fi

for beyondbug_asset in public/forest/reference/layer-base.png public/forest/reference/layer-middle.png public/forest/reference/layer-front.png public/forest/reference/ground.png public/forest/reference/dungeon.jpg public/fonts/reference/raleway-regular.woff2 public/fonts/reference/raleway-black.woff2; do
  if [[ ! -s "$beyondbug_asset" ]]; then
    printf 'Missing local artwork: %s. Run this from the updated BeyondBug checkout.\n' "$beyondbug_asset" >&2
    exit 1
  fi
done

"${beyondbug_cli[@]}" --version

printf 'Publishing the current code to the existing %s/%s project.\n' "$beyondbug_scope" "$beyondbug_project"
if ! "${beyondbug_cli[@]}" whoami >/dev/null 2>&1; then
  printf 'Sign in to Vercel in the browser when the official CLI asks.\n'
  if ! "${beyondbug_cli[@]}" login; then
    printf '\nVercel sign-in did not complete. No code was uploaded or promoted.\n' >&2
    printf 'Run: npx --yes vercel@68.6.0 login\n' >&2
    printf 'Open the NEW device URL it prints, approve sign-in in your browser, and keep the terminal open until login succeeds.\n' >&2
    printf 'If it reports fetch failed again, retry on another network (for example, a phone hotspot).\n' >&2
    printf 'After successful login, run npm run deploy again.\n' >&2
    exit 1
  fi
fi

# Inspect first: stop if the named project is absent or inaccessible.
# Never create another personal copy or a duplicate project automatically.
"${beyondbug_cli[@]}" project inspect "$beyondbug_project" --scope "$beyondbug_scope"
"${beyondbug_cli[@]}" link --yes --project "$beyondbug_project" --scope "$beyondbug_scope"

# Stage a production deployment before assigning the live domain.
beyondbug_deploy_flags=(--prod --skip-domain --force --yes --scope "$beyondbug_scope")
if [[ "$beyondbug_local_build" == true ]]; then
  printf '\nBuilding the production package on this computer before uploading it.\n'
  "${beyondbug_cli[@]}" pull --environment=production --yes --scope "$beyondbug_scope"
  if ! "${beyondbug_cli[@]}" build --prod --scope "$beyondbug_scope"; then
    printf 'Local Vercel build failed. Nothing was uploaded or promoted.\n' >&2
    exit 1
  fi
  if [[ ! -s .vercel/output/config.json ]]; then
    printf 'The local build produced no Vercel output config; stopping before upload.\n' >&2
    exit 1
  fi
  beyondbug_deploy_flags+=(--prebuilt --archive=tgz)
fi
if ! beyondbug_output="$("${beyondbug_cli[@]}" deploy "${beyondbug_deploy_flags[@]}")"; then
  printf '\nDeployment failed; the helper did not promote it.\n' >&2
  printf 'Read the build logs with: npx --yes vercel@68.6.0 inspect <deployment-url> --logs --scope netclub\n' >&2
  if [[ "$beyondbug_local_build" == false ]]; then
    printf 'For a cloud build that is killed, use npm run deploy:local to build on this computer and upload the prebuilt package.\n' >&2
  fi
  exit 1
fi
beyondbug_url="$(node --input-type=module - "$beyondbug_output" <<'NODE'
import {vercelOrigin} from './scripts/verify-deployment.mjs';
console.log(vercelOrigin(process.argv[2]));
NODE
)"
"${beyondbug_cli[@]}" promote "$beyondbug_url" --yes --scope "$beyondbug_scope"

printf '\nProduction deployment: %s\nChecking the public forest files...\n' "$beyondbug_url"
node scripts/verify-deployment.mjs "$beyondbug_domain"
printf '\nLive artwork verified: %s\n' "$beyondbug_domain"
