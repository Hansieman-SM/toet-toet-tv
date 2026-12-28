#!/bin/bash
# Short: Bath Time ABC – A is for Alligator, B is for Bubbles, C is for Comb … I is for Island (The Big Four in a tiled bathroom)
# (from ep/learn50_bath_abc.js, 12.0 s + 45.0 s, full 16:9 frame – contains text + bubbles, so no crop)
set -e; S=2026-12-28-short-bath-time-abc; O=release/$S; T=$(mktemp -d); mkdir -p $O
python3 ep/mix.py ep/learn50_bath_abc.js $T/audio.wav
OW=2560 OH=1440 node ep/learn50_bath_abc.js | ffmpeg -v error -y -f rawvideo -pix_fmt rgba -s 2560x1440 -r 30 -i - -i $T/audio.wav -c:v libx264 -preset slow -tune animation -crf 12 -pix_fmt yuv420p -c:a aac -b:a 192k -shortest $T/full.mp4
ffmpeg -v error -y -ss 12.0 -t 45.0 -i $T/full.mp4 -vf "fade=in:st=0:d=0.5,fade=out:st=44.0:d=1" -af "afade=in:st=0:d=0.5,afade=out:st=43.5:d=1.5" -c:v libx264 -preset slow -tune animation -crf 12 -pix_fmt yuv420p -c:a aac -b:a 192k $T/src.mp4
python3 tools/short.py $T/src.mp4 $T/$S.mp4 --title "Bath Time ABC" --sub "Alligator, Bubbles, Comb … splash!" --colors "#e7f5ff,#1971c2" --thumb-at 33.4
cp $T/$S.mp4 $T/$S-thumbnail.jpg $O/
