#!/usr/bin/env bash
# Cut the desktop hero film plate from the 4K stock placeholder (repo /Hero.mp4).
# design-direction.md §3 "Hero": tight 4:5 crop on the brick wall, shoulder, arm and hand (face kept
# out of frame so it reads as atmosphere, not a stock model shot); source 10.4s–18.4s, seamless 8s loop
# via a 0.8s crossfade of the tail into the head; darker, warmer grade so it sits in the palette; no audio.
# Outputs: public/video/hero-film.mp4 (H.264), public/video/hero-film.webm (AV1 if available, else VP9),
#          src/assets/film/hero-poster.jpg (first frame; optimised by astro:assets).
# THIS IS STOCK FOOTAGE — placeholder only (see docs/placeholders.md).
set -euo pipefail
cd "$(dirname "$0")/.."
SRC="${1:-Hero.mp4}"
OUT=public/video
mkdir -p "$OUT"

CROP="crop=1280:1600:1950:620,scale=720:900:flags=lanczos"
GRADE="colorbalance=rm=0.04:gm=0.01:bm=-0.04:rh=0.05:bh=-0.04:bs=0.02,curves=all='0/0.03 0.35/0.25 0.7/0.6 1/0.9',eq=saturation=0.75"
# clip1 = 10.4s..18.4s (body), clip2 = 9.6s..10.4s (head, crossfaded over the last 0.8s of the body)
FILTER="[0:v]trim=start=10.4:end=18.4,setpts=PTS-STARTPTS,${CROP},${GRADE},format=yuv420p[a];\
[0:v]trim=start=9.6:end=10.4,setpts=PTS-STARTPTS,${CROP},${GRADE},format=yuv420p[b];\
[a][b]xfade=transition=fade:duration=0.8:offset=7.2,fps=25,format=yuv420p[v]"

ffmpeg -v error -y -i "$SRC" -filter_complex "$FILTER" -map "[v]" -an \
  -c:v libx264 -profile:v high -preset slow -b:v 620k -maxrate 900k -bufsize 1800k \
  -pass 1 -passlogfile "${TMPDIR:-/tmp}/ww-hero" -f mp4 /dev/null
ffmpeg -v error -y -i "$SRC" -filter_complex "$FILTER" -map "[v]" -an \
  -c:v libx264 -profile:v high -preset slow -b:v 620k -maxrate 900k -bufsize 1800k \
  -pass 2 -passlogfile "${TMPDIR:-/tmp}/ww-hero" -movflags +faststart "$OUT/hero-film.mp4"

if ffmpeg -hide_banner -encoders 2>/dev/null | grep -q libsvtav1; then
  ffmpeg -v error -y -i "$SRC" -filter_complex "$FILTER" -map "[v]" -an \
    -c:v libsvtav1 -crf 40 -preset 6 -g 125 "$OUT/hero-film.webm"
else
  ffmpeg -v error -y -i "$SRC" -filter_complex "$FILTER" -map "[v]" -an \
    -c:v libvpx-vp9 -b:v 500k -row-mt 1 "$OUT/hero-film.webm"
fi

# poster = the frame the loop starts on
ffmpeg -v error -y -ss 10.4 -i "$SRC" -frames:v 1 -vf "${CROP},${GRADE}" -q:v 2 src/assets/film/hero-poster.jpg
rm -f "${TMPDIR:-/tmp}/ww-hero"*
ls -l "$OUT"
