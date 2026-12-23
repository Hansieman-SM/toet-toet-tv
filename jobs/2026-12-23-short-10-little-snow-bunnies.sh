#!/bin/bash
# Short: 10 Little Snow Bunnies – bunnies 1–6 peek out of the burrow and hop into line, tray + numerals + words
# (from ep/learn45_bunnies.js, 13.8 s + 44.0 s, full 16:9 frame – contains text + bubbles, so no crop)
set -e; S=2026-12-23-short-10-little-snow-bunnies; O=release/$S; T=$(mktemp -d); mkdir -p $O
python3 ep/mix.py ep/learn45_bunnies.js $T/audio.wav
OW=2560 OH=1440 node ep/learn45_bunnies.js | ffmpeg -v error -y -f rawvideo -pix_fmt rgba -s 2560x1440 -r 30 -i - -i $T/audio.wav -c:v libx264 -preset slow -tune animation -crf 12 -pix_fmt yuv420p -c:a aac -b:a 192k -shortest $T/full.mp4
ffmpeg -v error -y -ss 13.8 -t 44.0 -i $T/full.mp4 -vf "fade=in:st=0:d=0.5,fade=out:st=43.0:d=1" -af "afade=in:st=0:d=0.5,afade=out:st=42.5:d=1.5" -c:v libx264 -preset slow -tune animation -crf 12 -pix_fmt yuv420p -c:a aac -b:a 192k $T/src.mp4
python3 tools/short.py $T/src.mp4 $T/$S.mp4 --title "10 Little Snow Bunnies" --sub "Count with Little Truck Toet!" --colors "#f3f0ff,#7048e8" --thumb-at 33.6
cp $T/$S.mp4 $T/$S-thumbnail.jpg $O/
