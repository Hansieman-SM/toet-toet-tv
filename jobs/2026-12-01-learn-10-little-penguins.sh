#!/bin/bash
# rev2 (QC): penguin dance + bye-bye earlier – Toet rolls away before the subscribe pill appears
# Learning series #24 (THEMES #22) – Counting: 10 Little Penguins with Little Truck Toet (ep/learn24_penguins.js: sunny snowy day, a big
# snowy hill with an ice slide and a frozen pond by the road; ten little penguins (own coloured scarves, bobble hats, earmuffs) pop up on
# the hill, flop onto their tummies and slide down onto the pond one by one – tray of 10, numeral + number word, rising chime; TEN!,
# recap 1–10, pink winter sun, penguin waddle dance, bye-bye; new music penguins_long: bassoon lead, toy-piano answers, pizzicato bass,
# woodblock steps, 4/4 in C)
set -e; S=2026-12-01-learn-10-little-penguins; O=release/$S; mkdir -p $O
python3 ep/mix.py ep/learn24_penguins.js $O/audio.wav
SUBSCRIBE=1 OW=2560 OH=1440 node ep/learn24_penguins.js | ffmpeg -v error -y -f rawvideo -pix_fmt rgba -s 2560x1440 -r 30 -i - -i $O/audio.wav -c:v libx264 -preset slow -tune animation -crf 16 -pix_fmt yuv420p -c:a aac -b:a 192k -movflags +faststart -shortest $O/$S.mp4
THUMBBG=1 STILL=82.5 OW=1280 OH=720 node ep/learn24_penguins.js $O/bg.png
OW=1280 OH=720 node tools/thumb2.js $O/bg.png $O/$S-thumbnail.png "10 Little Penguins" "Count to 10 with Little Truck Toet"
ffmpeg -v error -y -i $O/$S-thumbnail.png -q:v 2 $O/$S-thumbnail.jpg
rm -f $O/audio.wav $O/bg.png
