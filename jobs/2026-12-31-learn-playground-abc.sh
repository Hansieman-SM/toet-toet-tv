#!/bin/bash
# Learning series #53 (THEMES #51) – ABC #18: Playground ABC with Little Truck Toet (ep/learn53_playground_abc.js).
# A sunny snowy park playground; per letter a wooden swing seat with the letter, a tyre-swing ring with an original playground
# thing (Acorn, Ball, Carousel … Yo-yo, Zip line) and a word card; Toet says "A is for Acorn!", Kiki watches. Recap A–Z, bye-bye.
# New music playabc_long (lib/audio_playabc.py, SAMPLED: recorder/glockenspiel lead, banjo, tuba, tambourine + claves, 6/8 in A).
set -e; S=2026-12-31-learn-playground-abc; O=release/$S; T=$(mktemp -d); mkdir -p $O
python3 ep/mix.py ep/learn53_playground_abc.js $T/audio.wav
SUBSCRIBE=1 OW=2560 OH=1440 node ep/learn53_playground_abc.js | ffmpeg -v error -y -f rawvideo -pix_fmt rgba -s 2560x1440 -r 30 -i - -i $T/audio.wav -c:v libx264 -preset slow -tune animation -crf 16 -pix_fmt yuv420p -c:a aac -b:a 192k -movflags +faststart -shortest $O/$S.mp4
THUMBBG=1 STILL=64 OW=1280 OH=720 node ep/learn53_playground_abc.js $T/bg.png
OW=1280 OH=720 node tools/thumb2.js $T/bg.png $O/$S-thumbnail.png "Playground ABC" "Learn the alphabet with Toet"
ffmpeg -v error -y -i $O/$S-thumbnail.png -q:v 2 $O/$S-thumbnail.jpg
