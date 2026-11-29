#!/usr/bin/env bash
# Subset Archivo (BOTH variable axes kept: wght 100–900, wdth 62–125) to the glyphs the display
# and label styles actually use: Basic Latin, Latin-1 symbols (no accented letters: Archivo is only
# used for English display/labels/prices; accented text falls back per glyph) + typographic punctuation.
# 90 KB (fontsource latin) -> ~59 KB. Requires fonttools + brotli:  pip install fonttools brotli
# Output is committed: src/assets/fonts/archivo-subset.woff2 (imported by src/components/Fonts.astro).
set -euo pipefail
cd "$(dirname "$0")/.."
PYFT="${PYFTSUBSET:-pyftsubset}"
"$PYFT" node_modules/@fontsource-variable/archivo/files/archivo-latin-standard-normal.woff2 \
  --unicodes="U+0020-007E,U+00A0-00BF,U+00D7,U+2013,U+2014,U+2018,U+2019,U+201C,U+201D,U+2022,U+2026,U+20AC,U+2192" \
  --layout-features='kern,liga,tnum,lnum,case' \
  --flavor=woff2 --output-file=src/assets/fonts/archivo-subset.woff2
ls -l src/assets/fonts/archivo-subset.woff2
