#!/bin/sh
# Tests in real browsers (needs Google Chrome). Start the game first with: npm run dev
#   tools/test/run.sh sheets                 the project sheets on a laptop and a phone screen
#   tools/test/run.sh players <name> <n>     n players in one test room, <name> is a file in tools/test/t, for example: players see 2
# Starts three message relays on this computer and stops them again. Pictures go to tools/test/out.
cd "$(dirname "$0")/../.."; export PJ="$PWD" SP="$PWD/tools/test/out"; mkdir -p "$SP"
case "$1" in
  sheets) node tools/test/sheets-laptop.mjs; node tools/test/sheets-phone.mjs ;;
  players) ids=""; for p in 1885 1886 1887; do node tools/test/broker.mjs $p & ids="$ids $!"; done; trap 'kill $ids 2>/dev/null' EXIT; sleep 1; node tools/test/multi.mjs "tools/test/t/${2:-see}.js" "${3:-2}" ;;
  *) sed -n '2,5p' "$0" ;;
esac
