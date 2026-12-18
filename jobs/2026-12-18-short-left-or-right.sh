#!/bin/bash
# Short: Left or Right? – the last fork: Toet goes the wrong way, tries again, left over the bridge, the star hops onto Kiki's tree
# (from ep/en29_leftright.js, 78.9 s + 56.8 s, full 16:9 frame – contains text + bubbles, so no crop)
set -e; S=2026-12-18-short-left-or-right; O=release/$S; T=$(mktemp -d); mkdir -p $O
python3 ep/mix.py ep/en29_leftright.js $T/audio.wav
OW=2560 OH=1440 node ep/en29_leftright.js | ffmpeg -v error -y -f rawvideo -pix_fmt rgba -s 2560x1440 -r 30 -i - -i $T/audio.wav -c:v libx264 -preset slow -tune animation -crf 12 -pix_fmt yuv420p -c:a aac -b:a 192k -shortest $T/full.mp4
ffmpeg -v error -y -ss 78.9 -t 56.8 -i $T/full.mp4 -vf "fade=in:st=0:d=0.5,fade=out:st=55.8:d=1" -af "afade=in:st=0:d=0.5,afade=out:st=55.3:d=1.5" -c:v libx264 -preset slow -tune animation -crf 12 -pix_fmt yuv420p -c:a aac -b:a 192k $T/src.mp4
python3 tools/short.py $T/src.mp4 $T/$S.mp4 --title "Left or Right?" --sub "Help Toet find the way!" --colors "#e7f5ff,#1c7ed6" --thumb-at 22.6
cp $T/$S.mp4 $T/$S-thumbnail.jpg $O/
