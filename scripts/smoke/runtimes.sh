#!/usr/bin/env bash
set -euo pipefail

PKG="$(cd "$(dirname "$0")/../.." && pwd)"
TOOLS="$(mktemp -d "${TMPDIR:-/tmp}/luoda-sdk-runtimes.XXXXXX")"
trap 'rm -rf "$TOOLS"' EXIT

test -f "$PKG/dist/index.js" || { echo "Build the SDK first: pnpm --filter @luodastudio/sdk build" >&2; exit 1; }

(cd "$TOOLS" && npm install --no-audit --no-fund --silent node22@npm:node@22 node24@npm:node@24 deno@2 miniflare@5 >/dev/null)

"$TOOLS/node_modules/node22/bin/node" "$PKG/scripts/smoke/cli.mjs"
"$TOOLS/node_modules/node24/bin/node" "$PKG/scripts/smoke/cli.mjs"
for node in node22 node24; do
  "$TOOLS/node_modules/$node/bin/node" "$PKG/dist/cli.js" --version >/dev/null
  "$TOOLS/node_modules/$node/bin/node" "$PKG/dist/cli.js" plugin validate "$PKG/scripts/smoke/plugin" >/dev/null
  echo "$node: luoda command ok"
done
if command -v bun >/dev/null 2>&1; then bun "$PKG/scripts/smoke/cli.mjs"; else echo "bun: not installed, skipped"; fi
"$TOOLS/node_modules/.bin/deno" run --allow-read="$PKG" "$PKG/scripts/smoke/cli.mjs"
MINIFLARE_MODULE="$TOOLS/node_modules/miniflare/dist/src/index.js" node "$PKG/scripts/smoke/worker-run.mjs" "$PKG"
