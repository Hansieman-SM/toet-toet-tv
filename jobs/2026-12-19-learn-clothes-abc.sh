#!/bin/bash
# Learning series #41 (THEMES #39) – ABC: Clothes ABC with Little Truck Toet (ep/learn41_clothes_abc.js). Bright winter shopping street;
# per letter a big coat button with the letter, an open wardrobe with an original piece of clothing, word card; recap A–Z.
# New music clothesabc_long (lib/audio_clothesabc.py): concertina, harp guitar, quiet treadle sewing machine, D.
set -e; S=2026-12-19-learn-clothes-abc; O=release/$S; T=$(mktemp -d); mkdir -p $O
python3 ep/mix.py ep/learn41_clothes_abc.js $T/audio.wav
SUBSCRIBE=1 OW=2560 OH=1440 node ep/learn41_clothes_abc.js | ffmpeg -v error -y -f rawvideo -pix_fmt rgba -s 2560x1440 -r 30 -i - -i $T/audio.wav -c:v libx264 -preset slow -tune animation -crf 16 -pix_fmt yuv420p -c:a aac -b:a 192k -movflags +faststart -shortest $O/$S.mp4
THUMBBG=1 STILL=29 OW=1280 OH=720 node ep/learn41_clothes_abc.js $T/bg.png
OW=1280 OH=720 node tools/thumb2.js $T/bg.png $O/$S-thumbnail.png "Clothes ABC" "with Little Truck Toet"
ffmpeg -v error -y -i $O/$S-thumbnail.png -q:v 2 $O/$S-thumbnail.jpg
