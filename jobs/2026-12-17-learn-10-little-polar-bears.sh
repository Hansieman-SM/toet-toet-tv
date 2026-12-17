#!/bin/bash
# Learning series #39 (THEMES #37) – Counting (December, winter): 10 Little Polar Bears with Little Truck Toet (ep/learn39_polarbears.js).
# A calm icy bay with little icebergs and floating ice floes; one by one ten polar bear cubs (each its own coloured knitted headband)
# swim in from the right with only their heads above the water, climb onto the snowy shore with a hop and shake the water off.
# Tray of 10, numeral + number word, rising chime per cub; at TEN they all shake together; recap 1–10; soft northern lights, bye-bye.
# New music polarbears_long (lib/audio_polarbears.py): gentle 3/4 'paddle waltz' in A – hollow-body jazz-guitar lead (new),
# tuned water-glass chords (new), brushed frame-drum pulse (new), pizzicato bass; new sfx shake + paddle.
set -e; S=2026-12-17-learn-10-little-polar-bears; O=release/$S; mkdir -p $O
python3 ep/mix.py ep/learn39_polarbears.js $O/audio.wav
SUBSCRIBE=1 OW=2560 OH=1440 node ep/learn39_polarbears.js | ffmpeg -v error -y -f rawvideo -pix_fmt rgba -s 2560x1440 -r 30 -i - -i $O/audio.wav -c:v libx264 -preset slow -tune animation -crf 16 -pix_fmt yuv420p -c:a aac -b:a 192k -movflags +faststart -shortest $O/$S.mp4
THUMBBG=1 STILL=60 OW=1280 OH=720 node ep/learn39_polarbears.js $O/bg.png
OW=1280 OH=720 node tools/thumb2.js $O/bg.png $O/$S-thumbnail.png "10 Little Polar Bears" "Count to 10 with Little Truck Toet"
ffmpeg -v error -y -i $O/$S-thumbnail.png -q:v 2 $O/$S-thumbnail.jpg
rm -f $O/audio.wav $O/bg.png
