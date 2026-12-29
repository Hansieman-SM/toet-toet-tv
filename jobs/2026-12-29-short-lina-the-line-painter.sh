#!/bin/bash
# Short: Lina the Line Painter – psssh, five white stripes across the road (One! … Five!), "How many stripes?" … "Five!"
# Re-render 2026-12-29: the stripe numbers 1–5 now sit just above the crossing (they touched the bottom edge of the frame).
# (from ep/en35_linepainter.js, 48.6 s + 46.0 s, full 16:9 frame – contains text + bubbles, so no crop)
set -e; S=2026-12-29-short-lina-the-line-painter; O=release/$S; T=$(mktemp -d); mkdir -p $O
python3 ep/mix.py ep/en35_linepainter.js $T/audio.wav
OW=2560 OH=1440 node ep/en35_linepainter.js | ffmpeg -v error -y -f rawvideo -pix_fmt rgba -s 2560x1440 -r 30 -i - -i $T/audio.wav -c:v libx264 -preset slow -tune animation -crf 12 -pix_fmt yuv420p -c:a aac -b:a 192k -shortest $T/full.mp4
ffmpeg -v error -y -ss 48.6 -t 46.0 -i $T/full.mp4 -vf "fade=in:st=0:d=0.5,fade=out:st=45.0:d=1" -af "afade=in:st=0:d=0.5,afade=out:st=44.5:d=1.5" -c:v libx264 -preset slow -tune animation -crf 12 -pix_fmt yuv420p -c:a aac -b:a 192k $T/src.mp4
python3 tools/short.py $T/src.mp4 $T/$S.mp4 --title "Lina the Line Painter" --sub "Count the stripes!" --colors "#e7f5ff,#1c7ed6" --thumb-at 29.5
cp $T/$S.mp4 $T/$S-thumbnail.jpg $O/
