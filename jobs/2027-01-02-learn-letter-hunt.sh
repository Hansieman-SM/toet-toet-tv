#!/bin/bash
# Learning series #55 (THEMES #53) – Can You Find It? (letters): Letter Hunt with Little Truck Toet (ep/learn55_letters.js). One calm
# look-and-find picture of a snowy village corner: six letters hide on the thing they start – H on the house sign, S on the snowman,
# T on the tree trunk, M on the mailbox, K on the kite, B on the birdhouse. Letter tile + "Can you find the letter…" + 3-dot pause →
# the picture dims, a round light on the letter, "H is for House!" (coloured first letter). Recap of six tiles, evening, bye-bye.
# New SAMPLED music letters_long (lib/audio_letters.py): piccolo / bassoon lead, jazz guitar, upright bass, bongos + claves, 3/4 D 108 bpm;
# new sfx tiletap / findglow.
set -e; S=2027-01-02-learn-letter-hunt; O=release/$S; T=$(mktemp -d); mkdir -p $O
python3 ep/mix.py ep/learn55_letters.js $T/audio.wav
SUBSCRIBE=1 OW=2560 OH=1440 node ep/learn55_letters.js | ffmpeg -v error -y -f rawvideo -pix_fmt rgba -s 2560x1440 -r 30 -i - -i $T/audio.wav -c:v libx264 -preset slow -tune animation -crf 16 -pix_fmt yuv420p -c:a aac -b:a 192k -movflags +faststart -shortest $O/$S.mp4
THUMBBG=1 STILL=30 OW=1280 OH=720 node ep/learn55_letters.js $T/bg.png
OW=1280 OH=720 node tools/thumb2.js $T/bg.png $O/$S-thumbnail.png "Letter Hunt!" "Can you find it?"
ffmpeg -v error -y -i $O/$S-thumbnail.png -q:v 2 $O/$S-thumbnail.jpg
# v2 2027-01-02: QC fix – smaller spotlight ring at the mailbox (kept well inside the frame), Toet's bubble moved off the snowman
