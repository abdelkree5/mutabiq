#!/usr/bin/env bash
set -euo pipefail
ROOT="$(cd "$(dirname "$0")/.." && pwd)"
TOKEN="$(cat "$HOME/.gh_token")"
BUILD=$(mktemp -d)
cp -r "$ROOT"/web/* "$BUILD"/
cd "$BUILD"
git init -q
git add -A
git -c user.email=abdelkree5@users.noreply.github.com -c user.name='Abdelkreem Frahat' commit -q -m "publish mutabiq static build"
git push -f "https://x-access-token:$TOKEN@github.com/abdelkree5/mutabiq.git" HEAD:gh-pages
rm -rf "$BUILD"
echo "published"
