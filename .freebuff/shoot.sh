#!/usr/bin/env bash
# Capture homepage sections with headless Chrome.
# Usage: shoot.sh <prefix> <width> <height> <url> [hashes...]
CHROME="/c/Program Files/Google/Chrome/Application/chrome.exe"
OUT="C:\\Users\\ayank\\Desktop\\REQM\\.freebuff\\shots"
PREFIX="$1"; W="$2"; H="$3"; URL="$4"; shift 4
shoot() {
  local name="$1"; local target="$2"
  local TMPDIR; TMPDIR=$(mktemp -d)
  "$CHROME" --headless=new --disable-gpu --hide-scrollbars --no-first-run \
    --user-data-dir="$TMPDIR" --window-size="$W,$H" --force-device-scale-factor=1 \
    --virtual-time-budget=9000 --screenshot="$OUT\\${PREFIX}-${name}.png" "$target" >/dev/null 2>&1
  rm -rf "$TMPDIR"
}
if [ $# -eq 0 ]; then
  shoot "top" "$URL"
else
  for h in "$@"; do
    shoot "$h" "$URL#$h"
  done
fi
ls -la "$(dirname "$0")/shots" | grep "${PREFIX}-"
