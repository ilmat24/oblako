#!/usr/bin/env bash
# Положить кит в папку проекта (копией, без доступа к GitHub при сборке).
#   scripts/install.sh <папка-кита-в-проекте> v0.5.0   — выпущенную версию
#   scripts/install.sh <папка-кита-в-проекте>          — текущие правки (посмотреть до выпуска)
# Если копию в проекте правили руками — останавливается и показывает файлы. --force — перезаписать.
set -euo pipefail
cd "$(dirname "$0")/.."
ROOT="$PWD"

FORCE=""; ARGS=()
for a in "$@"; do [ "$a" = "--force" ] && FORCE=1 || ARGS+=("$a"); done
TARGET="${ARGS[0]:-}"; TAG="${ARGS[1]:-}"
fail() { echo "✗ $*" >&2; exit 1; }
[ -n "$TARGET" ] || fail "куда класть: scripts/install.sh <папка> [vX.Y.Z]"
case "$TARGET" in "$ROOT"|"$ROOT"/*) fail "нельзя класть кит в сам репозиторий кита";; esac
mkdir -p "$TARGET"; TARGET="$(cd "$TARGET" && pwd)"

TMP="$(mktemp -d)"; trap 'rm -rf "$TMP"' EXIT
if [ -n "$TAG" ]; then
  git fetch -q --tags origin
  git rev-parse -q --verify "refs/tags/$TAG" >/dev/null || fail "нет тега $TAG"
  git archive "$TAG" | tar -x -C "$TMP"
  LABEL="$TAG"
else
  rsync -a --exclude .git ./ "$TMP/"
  LABEL="черновик (после $(git describe --tags --always), не выпущен)"
fi

# правили ли копию руками
M="$TARGET/.oblako-manifest"
if [ -f "$M" ]; then
  CHANGED="$( (cd "$TARGET" && shasum -c "$M" 2>/dev/null | grep -v ': OK$' || true) )"
  EXTRA="$( (cd "$TARGET" && comm -13 \
    <(sed -E 's/^[0-9a-f]+  (\.\/)?//' "$M" | sort) \
    <(find . -type f ! -name .oblako-manifest | sed 's|^\./||' | sort) | sed 's/$/: новый файл/') )"
  if [ -n "$CHANGED$EXTRA" ] && [ -z "$FORCE" ]; then
    echo "✗ Копию кита в $TARGET правили руками:" >&2
    printf '%s\n%s\n' "$CHANGED" "$EXTRA" | sed '/^$/d; s/^/   /' >&2
    echo "  Перенеси правки в репозиторий кита или запусти с --force, чтобы перезаписать." >&2
    exit 1
  fi
fi

rsync -a --delete --exclude scripts --exclude package.json --exclude CHANGELOG.md --exclude .gitignore --exclude .oblako-manifest "$TMP/" "$TARGET/"
cat > "$TARGET/SOURCE.md" <<MD
# Копия кита oblako — $LABEL

Здесь не править: изменения потеряются при следующем обновлении.
Оригинал — https://github.com/ilmat24/oblako. Обновление — \`scripts/install.sh\` в репозитории кита.
MD
(cd "$TARGET" && find . -type f ! -name .oblako-manifest | sort | xargs shasum > .oblako-manifest)
echo "✓ Кит $LABEL → $TARGET"
