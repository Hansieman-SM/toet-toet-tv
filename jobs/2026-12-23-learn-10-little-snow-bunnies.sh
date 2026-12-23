#!/bin/bash
# Learning series #45 (THEMES #43) – Counting: 10 Little Snow Bunnies with Little Truck Toet (ep/learn45_bunnies.js). Snowy meadow at
# the edge of a birch wood; ten bunnies (own design, each its own fur + coloured ear bow) peek out of a burrow and hop to their place;
# tray of 10, numeral + number word, rising chime; bunny hop at TEN; recap 1–10; crescent moon, bye-bye.
# New music bunnies_long (lib/audio_bunnies.py): hulusi-like gourd flute + drone, sheng-like mouth-organ chords, tabla-like drums, 2/4 G.
set -e; S=2026-12-23-learn-10-little-snow-bunnies; O=release/$S; T=$(mktemp -d); mkdir -p $O
python3 ep/mix.py ep/learn45_bunnies.js $T/audio.wav
SUBSCRIBE=1 OW=2560 OH=1440 node ep/learn45_bunnies.js | ffmpeg -v error -y -f rawvideo -pix_fmt rgba -s 2560x1440 -r 30 -i - -i $T/audio.wav -c:v libx264 -preset slow -tune animation -crf 16 -pix_fmt yuv420p -c:a aac -b:a 192k -movflags +faststart -shortest $O/$S.mp4
THUMBBG=1 STILL=82 OW=1280 OH=720 node ep/learn45_bunnies.js $T/bg.png
OW=1280 OH=720 node tools/thumb2.js $T/bg.png $O/$S-thumbnail.png "10 Little Snow Bunnies" "Count with Little Truck Toet"
ffmpeg -v error -y -i $O/$S-thumbnail.png -q:v 2 $O/$S-thumbnail.jpg
