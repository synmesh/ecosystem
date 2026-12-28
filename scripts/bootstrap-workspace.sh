#!/usr/bin/env sh
# bootstrap-workspace.sh — Clone all 5 synmesh org repos side-by-side in one parent folder.
#
# Usage:
#   ./ecosystem/scripts/bootstrap-workspace.sh                   # canonical Codeberg HTTPS
#   ./ecosystem/scripts/bootstrap-workspace.sh --mirror github   # GitHub mirror HTTPS
#   ./ecosystem/scripts/bootstrap-workspace.sh --ssh             # Codeberg SSH
set -e

BASE_URL="https://codeberg.org/synmesh"

while [ $# -gt 0 ]; do
  case "$1" in
    --mirror)
      shift
      if [ "$1" = "github" ]; then
        BASE_URL="https://github.com/synmesh"
      else
        BASE_URL="https://codeberg.org/synmesh"
      fi
      ;;
    --ssh)
      BASE_URL="git@codeberg.org:synmesh"
      ;;
    --help|-h)
      echo "Usage: $0 [--mirror github|codeberg] [--ssh]"
      exit 0
      ;;
    *)
      echo "Unknown flag: $1" >&2
      exit 1
      ;;
  esac
  shift
done

SCRIPT_DIR="$(CDPATH= cd -- "$(dirname -- "$0")" && pwd)"
ECOSYSTEM_DIR="$(CDPATH= cd -- "$SCRIPT_DIR/.." && pwd)"
WORKSPACE_DIR="$(CDPATH= cd -- "$ECOSYSTEM_DIR/.." && pwd)"

echo "Bootstrapping synmesh workspace in: $WORKSPACE_DIR"
echo "Source forge: $BASE_URL"

for repo in ecosystem core Anamnesis cairntag holovia-studios; do
  TARGET="$WORKSPACE_DIR/$repo"
  if [ -d "$TARGET/.git" ]; then
    echo "  • $repo already exists (skipping clone)"
  else
    echo "  ↓ Cloning $repo..."
    git clone "$BASE_URL/$repo.git" "$TARGET"
  fi
done

echo ""
echo "Done! Next optional steps:"
echo "  1. Local Anamnesis <-> core patch: cp \"$WORKSPACE_DIR/Anamnesis/.cargo/config.local.example.toml\" \"$WORKSPACE_DIR/Anamnesis/.cargo/config.toml\""
echo "  2. Install token/Explorer pre-commit hook: node \"$ECOSYSTEM_DIR/scripts/sync-architecture-explorer.mjs\" --install-hook"
