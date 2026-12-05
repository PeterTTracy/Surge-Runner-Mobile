#!/usr/bin/env bash
# One command that proves the build still loads and still plays the same.
set -euo pipefail
cd "$(dirname "$0")/.."
node tools/build.js --check
node tools/sim.js syntax
node tools/sim.js golden
node tools/sim.js balance 20 4
if node -e "require('playwright')" 2>/dev/null; then node tools/smoke.js
else echo "smoke: skipped (Playwright not installed; 'npm i -D playwright && npx playwright install chromium' enables it)"; fi
echo "check: all green"
