#!/bin/sh
# Build the site and publish it with GitHub Pages. Only the built site is uploaded, not the source.
# The site is on the branch main, the source on the branch source.
# usage: tools/deploy.sh [github-user] [repo]   (CO="Name <mail>" adds a co-author line)
set -e
cd "$(dirname "$0")/.."; U=${1:-ysfgrer}; R=${2:-runway-park}; export SITE="https://$U.github.io/$R/"
npx vite build | tail -3
# stop if something private slipped into the build
if grep -rIlE "/Users/|@gmail|(^|[^0-9.])0[0-9]{8}([^0-9]|$)" dist; then echo "private text found, not publishing"; exit 1; fi
D=.deploy
if [ ! -d $D/.git ]; then # on a new computer: continue the published branch
  if git ls-remote --exit-code "https://github.com/$U/$R.git" main >/dev/null 2>&1; then git clone -q --depth 1 -b main "https://github.com/$U/$R.git" $D; else mkdir -p $D; git -C $D init -q -b main; fi
  git -C $D config user.name "$U"; git -C $D config user.email "$(gh api user --jq '"\(.id)+\(.login)@users.noreply.github.com"')"
fi
rsync -a --delete --exclude .git dist/ $D/
cat > $D/README.md <<T
# Runway Park

A landscape design project for Bursa, Türkiye, that you can walk, ride and fly through in the browser.

Play: $SITE

Design: Y. Emre Gürer. Landscape Design IV.

This branch is the built site. The source code and the handover notes are on the branch [source](https://github.com/$U/$R/tree/source).
T
cat > $D/AGENTS.md <<T
This branch (main) holds only the built site and is written by tools/deploy.sh. Do not edit it.
Work on the branch \`source\` and read AGENTS.md there first: git checkout source
T
gh repo view $U/$R >/dev/null 2>&1 || gh repo create $U/$R --public --description "Runway Park, Bursa. A landscape design project you can walk into." --homepage "$SITE"
git -C $D remote get-url origin >/dev/null 2>&1 || git -C $D remote add origin "https://github.com/$U/$R.git"
git -C $D add -A; git -C $D commit -qm "Publish site${CO:+

Co-Authored-By: $CO}" || echo "nothing new"
git -C $D -c credential.helper= -c credential.helper='!gh auth git-credential' push -q origin main
gh api repos/$U/$R/pages >/dev/null 2>&1 || gh api -X POST repos/$U/$R/pages -f 'source[branch]=main' -f 'source[path]=/' >/dev/null
echo "published $SITE"
