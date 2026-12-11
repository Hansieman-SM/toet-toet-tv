#!/bin/bash
# Learning series #33 (THEMES #31) – Counting (December): 10 Little Reindeer with Little Truck Toet (ep/learn33_reindeer.js).
# A soft pink-blue winter dusk with a sleepy crescent moon and the first stars; Toet parks by a snowy hill with a little pine wood.
# One by one ten little reindeer (own design: round brown body, cream belly, small branching antlers, blinking eyes, each its own
# coloured scarf with a tiny golden bell) peek out between the pines and trot down the hill to their place in the line by the road.
# Tray of 10, numeral + number word, rising chime per reindeer; at TEN they all nod and their bells jingle softly; recap 1–10,
# reindeer hop, Toet rolls away before the subscribe pill.
# New music reindeer_long: gentle trotting 6/8 in G – bowed-psaltery lead (new), coconut-shell hoof clops (new), plucked bass, warm pad.
set -e; S=2026-12-11-learn-10-little-reindeer; O=release/$S; mkdir -p $O
python3 ep/mix.py ep/learn33_reindeer.js $O/audio.wav
SUBSCRIBE=1 OW=2560 OH=1440 node ep/learn33_reindeer.js | ffmpeg -v error -y -f rawvideo -pix_fmt rgba -s 2560x1440 -r 30 -i - -i $O/audio.wav -c:v libx264 -preset slow -tune animation -crf 16 -pix_fmt yuv420p -c:a aac -b:a 192k -movflags +faststart -shortest $O/$S.mp4
THUMBBG=1 STILL=60 OW=1280 OH=720 node ep/learn33_reindeer.js $O/bg.png
OW=1280 OH=720 node tools/thumb2.js $O/bg.png $O/$S-thumbnail.png "10 Little Reindeer" "Count to 10 with Little Truck Toet"
ffmpeg -v error -y -i $O/$S-thumbnail.png -q:v 2 $O/$S-thumbnail.jpg
rm -f $O/audio.wav $O/bg.png
