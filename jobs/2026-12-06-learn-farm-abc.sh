#!/bin/bash
# Learning series #29 (THEMES #27) – ABC (December, winter – no Christmas): Farm ABC with Little Truck Toet (ep/learn29_farm_abc.js).
# Toet drives to a snowy farm on a soft winter morning (red barn with a snowy roof + weathervane, silo, snowy fence, hay bales, pines).
# Per letter (5 s): alphabet strip, wooden letter block with a snow cap, picture card with an own-design farm drawing (A Alpaca, B Barn,
# C Cow … X on the gate (the X brace – learn the shape), Y Yarn, Z Zigzag fence – all with faces + gentle motion), word card,
# "A is for Alpaca!" in Toet's bubble. Recap of 26 tiles, "Bye bye, farm friends!" and Toet rolls away before the subscribe pill.
# New music farmabc_long: calm 6/8 barn dance in D – hammered dulcimer lead (new), pizzicato bass, nylon plucks, shaker, far cowbell (new).
set -e; S=2026-12-06-learn-farm-abc; O=release/$S; mkdir -p $O
python3 ep/mix.py ep/learn29_farm_abc.js $O/audio.wav
SUBSCRIBE=1 OW=2560 OH=1440 node ep/learn29_farm_abc.js | ffmpeg -v error -y -f rawvideo -pix_fmt rgba -s 2560x1440 -r 30 -i - -i $O/audio.wav -c:v libx264 -preset slow -tune animation -crf 16 -pix_fmt yuv420p -c:a aac -b:a 192k -movflags +faststart -shortest $O/$S.mp4
THUMBBG=1 STILL=23.6 OW=1280 OH=720 node ep/learn29_farm_abc.js $O/bg.png
OW=1280 OH=720 node tools/thumb2.js $O/bg.png $O/$S-thumbnail.png "Farm ABC" "Learn the Alphabet with Little Truck Toet"
ffmpeg -v error -y -i $O/$S-thumbnail.png -q:v 2 $O/$S-thumbnail.jpg
rm -f $O/audio.wav $O/bg.png
