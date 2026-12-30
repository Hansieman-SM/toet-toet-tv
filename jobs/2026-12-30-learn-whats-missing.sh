#!/bin/bash
# Re-render 2026-12-30: shorter subtitle on the title card ("Can You Find It?") – the long one ran out of the card.
# Learning series #52 (THEMES #50) – Can You Find It? (memory game): What's Missing? with Little Truck Toet (ep/learn52_missing.js).
# A little puppet theatre in the snowy park; 3, 4 and 5 everyday things with faces and names pop onto the stage, "Close your eyes!",
# the curtains close and open, one thing is gone (dashed "?"), "What is missing?" + 3-dot pause → it pops back with its name.
# Recap of the five missing things; evening, curtains close, bye-bye.
# New music missing_long (lib/audio_missing.py, SAMPLED: vibraphone/oboe lead, pizzicato, fingered bass, woodblock + brush hat, G);
# new sfx curtain, popin.
set -e; S=2026-12-30-learn-whats-missing; O=release/$S; T=$(mktemp -d); mkdir -p $O
python3 ep/mix.py ep/learn52_missing.js $T/audio.wav
SUBSCRIBE=1 OW=2560 OH=1440 node ep/learn52_missing.js | ffmpeg -v error -y -f rawvideo -pix_fmt rgba -s 2560x1440 -r 30 -i - -i $T/audio.wav -c:v libx264 -preset slow -tune animation -crf 16 -pix_fmt yuv420p -c:a aac -b:a 192k -movflags +faststart -shortest $O/$S.mp4
THUMBBG=1 STILL=60 OW=1280 OH=720 node ep/learn52_missing.js $T/bg.png
OW=1280 OH=720 node tools/thumb2.js $T/bg.png $O/$S-thumbnail.png "What's Missing?" "A memory game with Toet"
ffmpeg -v error -y -i $O/$S-thumbnail.png -q:v 2 $O/$S-thumbnail.jpg
