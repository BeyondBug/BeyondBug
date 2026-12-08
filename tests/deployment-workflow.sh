#!/usr/bin/env bash
# Exercise the real deployment helper without contacting Vercel or changing this checkout.
set -euo pipefail
workflow_root="$(cd -- "$(dirname -- "${BASH_SOURCE[0]}")/.." && pwd)"
workflow_fixture="$(mktemp -d "${TMPDIR:-/tmp}/beyondbug-prebuilt.XXXXXX")"
trap 'rm -rf -- "$workflow_fixture"' EXIT
mkdir -p "$workflow_fixture/scripts" "$workflow_fixture/bin" "$workflow_fixture/public/forest/reference" "$workflow_fixture/public/fonts/reference"
cp "$workflow_root/scripts/deploy-vercel.sh" "$workflow_fixture/scripts/"
for workflow_asset in layer-base.png layer-middle.png layer-front.png ground.png dungeon.jpg; do
  printf fixture > "$workflow_fixture/public/forest/reference/$workflow_asset"
done
for workflow_font in raleway-regular.woff2 raleway-black.woff2; do
  printf fixture > "$workflow_fixture/public/fonts/reference/$workflow_font"
done
cat > "$workflow_fixture/bin/npx" <<'MOCK'
#!/usr/bin/env bash
printf 'npx %s\n' "$*" >> "$BEYONDBUG_TEST_LOG"
case "$3" in
  --version|whoami|project|link) exit 0 ;;
  pull) exit "${BEYONDBUG_TEST_PULL_STATUS:-0}" ;;
  build)
    if [[ "${BEYONDBUG_TEST_BUILD_STATUS:-0}" != 0 ]]; then exit "$BEYONDBUG_TEST_BUILD_STATUS"; fi
    if [[ "${BEYONDBUG_TEST_NO_OUTPUT:-0}" != 1 ]]; then
      mkdir -p .vercel/output
      printf '{"version":3}\n' > .vercel/output/config.json
    fi
    exit 0 ;;
  deploy) printf 'https://beyond-bug-test.vercel.app\n'; exit "${BEYONDBUG_TEST_DEPLOY_STATUS:-0}" ;;
  promote) exit 0 ;;
  *) exit 99 ;;
esac
MOCK
cat > "$workflow_fixture/bin/node" <<'MOCK'
#!/usr/bin/env bash
printf 'node %s\n' "$*" >> "$BEYONDBUG_TEST_LOG"
case "$1" in
  --input-type=module) cat >/dev/null; printf 'https://beyond-bug-test.vercel.app\n' ;;
  scripts/verify-deployment.mjs) exit 0 ;;
  *) exit 99 ;;
esac
MOCK
chmod +x "$workflow_fixture/bin/npx" "$workflow_fixture/bin/node"
export PATH="$workflow_fixture/bin:$PATH"
export VERCEL_ORG_ID='' VERCEL_PROJECT_ID=''
export BEYONDBUG_TEST_LOG="$workflow_fixture/commands"
cd "$workflow_fixture"

bash scripts/deploy-vercel.sh --local-build >stdout 2>stderr
# Check the actual command order and production flags.
expected_order='pull build deploy promote verify'
actual_order="$(awk '/npx .* pull /{printf "pull "} /npx .* build /{printf "build "} /npx .* deploy /{printf "deploy "} /npx .* promote /{printf "promote "} /node scripts\/verify-deployment/{printf "verify"}' "$BEYONDBUG_TEST_LOG")"
[[ "$actual_order" == "$expected_order" ]]
grep -q -- 'pull --environment=production --yes --scope netclub' "$BEYONDBUG_TEST_LOG"
grep -q -- 'build --prod --scope netclub' "$BEYONDBUG_TEST_LOG"
grep -q -- 'deploy --prod --skip-domain --force --yes --scope netclub --prebuilt --archive=tgz' "$BEYONDBUG_TEST_LOG"
printf 'PASS: production pull/build/prebuilt upload/promotion/asset verification order\n'

for workflow_failure in pull build missing-output upload; do
  : > "$BEYONDBUG_TEST_LOG"
  rm -f .vercel/output/config.json
  export BEYONDBUG_TEST_PULL_STATUS=0 BEYONDBUG_TEST_BUILD_STATUS=0 BEYONDBUG_TEST_NO_OUTPUT=0 BEYONDBUG_TEST_DEPLOY_STATUS=0
  case "$workflow_failure" in
    pull) export BEYONDBUG_TEST_PULL_STATUS=23 ;;
    build) export BEYONDBUG_TEST_BUILD_STATUS=137 ;;
    missing-output) export BEYONDBUG_TEST_NO_OUTPUT=1 ;;
    upload) export BEYONDBUG_TEST_DEPLOY_STATUS=17 ;;
  esac
  if bash scripts/deploy-vercel.sh --local-build >stdout 2>stderr; then
    printf 'FAIL: %s failure was ignored\n' "$workflow_failure" >&2
    exit 1
  fi
  if grep -Eq 'npx .* promote |node scripts/verify-deployment' "$BEYONDBUG_TEST_LOG"; then
    printf 'FAIL: promoted after %s failure\n' "$workflow_failure" >&2
    exit 1
  fi
  if [[ "$workflow_failure" != upload ]] && grep -q 'npx .* deploy ' "$BEYONDBUG_TEST_LOG"; then
    printf 'FAIL: uploaded after %s failure\n' "$workflow_failure" >&2
    exit 1
  fi
  printf 'PASS: %s failure stops before promotion\n' "$workflow_failure"
done
