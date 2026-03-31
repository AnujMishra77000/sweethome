#!/usr/bin/env bash
set -euo pipefail

ROOT_DIR="$(cd "$(dirname "$0")/.." && pwd)"
TARGET_DIR="$ROOT_DIR/public/images/curated"

PACK="${1:-}"
if [[ "$PACK" != "v1" && "$PACK" != "v2" ]]; then
  echo "Usage: bash scripts/switch-asset-pack.sh v1|v2"
  exit 1
fi

if [[ "$PACK" == "v1" ]]; then
  SOURCE_DIR="$ROOT_DIR/public/images/curated-v1"
else
  SOURCE_DIR="$ROOT_DIR/public/images/curated-v2"
fi

if [[ ! -d "$SOURCE_DIR" ]]; then
  echo "Source pack not found: $SOURCE_DIR"
  exit 1
fi

cp -f "$SOURCE_DIR"/*.svg "$TARGET_DIR"/

echo "Switched active asset pack to $PACK"

echo "Active path: $TARGET_DIR"
