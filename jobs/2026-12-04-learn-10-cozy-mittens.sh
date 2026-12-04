#!/bin/bash
# Learning series #27 (THEMES #25) – Counting (December): 10 Cozy Mittens with The Big Four (ep/learn27_mittens.js). Snowy savanna
# afternoon: after playing in the snow the friends hang their wet mittens on a clothesline between two snowy posts – ten smiling mittens
# (each its own colour + pattern) hop out of a wicker basket onto their pegs one by one. Tray of 10, numeral + number word side by side,
# rising chime, TEN!, recap 1–10, the sun comes out, bye-bye (friends walk off before the subscribe pill).
# New music mittens_long: cosy 3/4 waltz in A – ocarina lead, felt piano, soft tuba bass, brushes, sleigh-bell shimmer.
set -e; S=2026-12-04-learn-10-cozy-mittens; O=release/$S; mkdir -p $O
python3 ep/mix.py ep/learn27_mittens.js $O/audio.wav
SUBSCRIBE=1 OW=2560 OH=1440 node ep/learn27_mittens.js | ffmpeg -v error -y -f rawvideo -pix_fmt rgba -s 2560x1440 -r 30 -i - -i $O/audio.wav -c:v libx264 -preset slow -tune animation -crf 16 -pix_fmt yuv420p -c:a aac -b:a 192k -movflags +faststart -shortest $O/$S.mp4
THUMBBG=1 STILL=86 OW=1280 OH=720 node ep/learn27_mittens.js $O/bg.png
OW=1280 OH=720 node tools/thumb2.js $O/bg.png $O/$S-thumbnail.png "10 Cozy Mittens" "Count to 10 with The Big Four"
ffmpeg -v error -y -i $O/$S-thumbnail.png -q:v 2 $O/$S-thumbnail.jpg
rm -f $O/audio.wav $O/bg.png
