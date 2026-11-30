#!/usr/bin/env bash
set -euo pipefail
umask 022

readonly ROOT_DIR="$(cd -- "$(dirname -- "${BASH_SOURCE[0]}")" && pwd)"
readonly DIST_DIR="$ROOT_DIR/dist"
readonly ARCHIVE="$ROOT_DIR/smeraldo-boutique.zip"
readonly TEMP_ARCHIVE="$ROOT_DIR/.smeraldo-boutique.zip.tmp"

command -v zip >/dev/null || {
  echo "Error: 'zip' is required to create the archive." >&2
  exit 1
}

cd "$ROOT_DIR"
npm run build

find "$DIST_DIR" -type d -exec chmod 755 {} +
find "$DIST_DIR" -type f -exec chmod 644 {} +

rm -f "$TEMP_ARCHIVE"
(
  cd "$DIST_DIR"
  zip -qr "$TEMP_ARCHIVE" .
)
mv "$TEMP_ARCHIVE" "$ARCHIVE"

echo "Created: $ARCHIVE"
