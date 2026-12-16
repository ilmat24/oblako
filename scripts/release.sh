#!/usr/bin/env bash
# Выпустить версию кита: номер в package.json, запись в CHANGELOG, коммит, тег, push.
#   scripts/release.sh 0.5.0 "Что нового" ["Что ломает"]
set -euo pipefail
cd "$(dirname "$0")/.."

V="${1:-}"; NEW="${2:-}"; BREAKS="${3:-ничего}"
fail() { echo "✗ $*" >&2; exit 1; }
[[ "$V" =~ ^[0-9]+\.[0-9]+\.[0-9]+$ ]] || fail "версия вида 0.5.0: scripts/release.sh 0.5.0 \"Что нового\""
[ -n "$NEW" ] || fail "нужно «Что нового» вторым аргументом"
git fetch -q --tags origin
git rev-parse -q --verify "refs/tags/v$V" >/dev/null && fail "v$V уже есть"

node -e 'const f="package.json",p=require("./"+f);p.version=process.argv[1];require("fs").writeFileSync(f,JSON.stringify(p,null,2)+"\n")' "$V"
node -e '
const fs=require("fs"),[v,n,b]=process.argv.slice(1),d=new Date().toISOString().slice(0,10);
const s=fs.readFileSync("CHANGELOG.md","utf8"),i=s.indexOf("## ");
const e=`## v${v} — ${d}\n\n${n.split("\\n").map(l=>"- "+l).join("\n")}\n- Ломает: ${b}.\n\n`;
fs.writeFileSync("CHANGELOG.md",i<0?s+"\n"+e:s.slice(0,i)+e+s.slice(i));' "$V" "$NEW" "$BREAKS"

git add -A
git -c user.name=ilmat24 -c user.email=83281059+ilmat24@users.noreply.github.com commit -qm "v$V: $NEW"
git tag -a "v$V" -m "v$V"
git push -q origin HEAD
git push -q origin "v$V"
git ls-tree -r --name-only "v$V" | grep -q '^components/Button.tsx$' || fail "в теге нет кода — проверь"
echo "✓ v$V выпущена: https://github.com/ilmat24/oblako/tree/v$V"
