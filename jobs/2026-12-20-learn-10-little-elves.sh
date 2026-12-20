#!/bin/bash
# Learning series #42 (THEMES #40) – Counting (December, Christmas): 10 Little Elves with The Big Four (ep/learn42_elves.js).
# A big snowy fir tree with a little round door; ten little elves (own design) trot out one by one to one long row and ring a golden
# hand bell – ten rising notes; at TEN they play a small original bell tune; recap 1–10; tree lights, elf parade, "Merry Christmas!".
# New music elves_long (lib/audio_elves.py): soft hurdy-gurdy, hammered strings, wooden-clog taps, pizzicato bass, D.
set -e; S=2026-12-20-learn-10-little-elves; O=release/$S; T=$(mktemp -d); mkdir -p $O
python3 ep/mix.py ep/learn42_elves.js $T/audio.wav
SUBSCRIBE=1 OW=2560 OH=1440 node ep/learn42_elves.js | ffmpeg -v error -y -f rawvideo -pix_fmt rgba -s 2560x1440 -r 30 -i - -i $T/audio.wav -c:v libx264 -preset slow -tune animation -crf 16 -pix_fmt yuv420p -c:a aac -b:a 192k -movflags +faststart -shortest $O/$S.mp4
THUMBBG=1 STILL=97.6 OW=1280 OH=720 node ep/learn42_elves.js $T/bg.png
OW=1280 OH=720 node tools/thumb2.js $T/bg.png $O/$S-thumbnail.png "10 Little Elves" "Count to 10 with The Big Four"
ffmpeg -v error -y -i $O/$S-thumbnail.png -q:v 2 $O/$S-thumbnail.jpg
