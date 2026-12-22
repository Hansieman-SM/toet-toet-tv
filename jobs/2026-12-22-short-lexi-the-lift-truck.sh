#!/bin/bash
# Short: Lexi the Lift Truck – the four bulbs go up one by one: "What colour is this bulb?" Red! Yellow! Green! Blue!
# (from ep/en31_lexi.js, 51.2 s + 43.4 s, full 16:9 frame – contains text + bubbles, so no crop)
set -e; S=2026-12-22-short-lexi-the-lift-truck; O=release/$S; T=$(mktemp -d); mkdir -p $O
python3 ep/mix.py ep/en31_lexi.js $T/audio.wav
OW=2560 OH=1440 node ep/en31_lexi.js | ffmpeg -v error -y -f rawvideo -pix_fmt rgba -s 2560x1440 -r 30 -i - -i $T/audio.wav -c:v libx264 -preset slow -tune animation -crf 12 -pix_fmt yuv420p -c:a aac -b:a 192k -shortest $T/full.mp4
ffmpeg -v error -y -ss 51.2 -t 43.4 -i $T/full.mp4 -vf "fade=in:st=0:d=0.5,fade=out:st=42.4:d=1" -af "afade=in:st=0:d=0.5,afade=out:st=41.9:d=1.5" -c:v libx264 -preset slow -tune animation -crf 12 -pix_fmt yuv420p -c:a aac -b:a 192k $T/src.mp4
python3 tools/short.py $T/src.mp4 $T/$S.mp4 --title "Lexi the Lift Truck" --sub "Red, yellow, green, blue!" --colors "#e3fafc,#1098ad" --thumb-at 9.5
cp $T/$S.mp4 $T/$S-thumbnail.jpg $O/
