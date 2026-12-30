#!/bin/bash
# Short: What's Missing? – ball, mitten, teddy … close your eyes … "The TEDDY!"; duck, star, apple … "The STAR!" (memory game with Toet)
# (from ep/learn52_missing.js, 14.8 s + 42.0 s, full 16:9 frame – contains text + bubbles, so no crop)
set -e; S=2026-12-30-short-whats-missing; O=release/$S; T=$(mktemp -d); mkdir -p $O
python3 ep/mix.py ep/learn52_missing.js $T/audio.wav
OW=2560 OH=1440 node ep/learn52_missing.js | ffmpeg -v error -y -f rawvideo -pix_fmt rgba -s 2560x1440 -r 30 -i - -i $T/audio.wav -c:v libx264 -preset slow -tune animation -crf 12 -pix_fmt yuv420p -c:a aac -b:a 192k -shortest $T/full.mp4
ffmpeg -v error -y -ss 14.8 -t 42.0 -i $T/full.mp4 -vf "fade=in:st=0:d=0.5,fade=out:st=41.0:d=1" -af "afade=in:st=0:d=0.5,afade=out:st=40.5:d=1.5" -c:v libx264 -preset slow -tune animation -crf 12 -pix_fmt yuv420p -c:a aac -b:a 192k $T/src.mp4
python3 tools/short.py $T/src.mp4 $T/$S.mp4 --title "What's Missing?" --sub "A memory game with Toet" --colors "#f3f0ff,#7048e8" --thumb-at 16.6
cp $T/$S.mp4 $T/$S-thumbnail.jpg $O/
