#!/bin/bash
# Learning series #54 (THEMES #52) – Counting (January): 10 Little Icicles with The Big Four (ep/learn54_icicles.js). A still, sunny
# January afternoon: the friends stand in front of a little log cabin with a thick snowy roof; one by one ten little icicles (own
# design: glassy drop shape in its own ice tint, highlight, eyes that open and blink, tiny smile) slowly grow from the roof edge with
# a shimmer, then a drop falls – plink! – ten plinks up the scale. Tray of 10, numeral + word; at TEN the icicles drip a little tune;
# recap 1–10; golden light, the icicles close their eyes, bye-bye. New SAMPLED music icicles_long (lib/audio_icicles.py): 3/4 in C –
# hammered dulcimer / pan flute lead, electric piano, contrabass, triangle + soft jingle; new sfx iceplink / icegrow.
set -e; S=2027-01-01-learn-10-little-icicles; O=release/$S; T=$(mktemp -d); mkdir -p $O
python3 ep/mix.py ep/learn54_icicles.js $T/audio.wav
SUBSCRIBE=1 OW=2560 OH=1440 node ep/learn54_icicles.js | ffmpeg -v error -y -f rawvideo -pix_fmt rgba -s 2560x1440 -r 30 -i - -i $T/audio.wav -c:v libx264 -preset slow -tune animation -crf 16 -pix_fmt yuv420p -c:a aac -b:a 192k -movflags +faststart -shortest $O/$S.mp4
THUMBBG=1 STILL=88 OW=1280 OH=720 node ep/learn54_icicles.js $T/bg.png
OW=1280 OH=720 node tools/thumb2.js $T/bg.png $O/$S-thumbnail.png "10 Little Icicles" "Count with The Big Four"
ffmpeg -v error -y -i $O/$S-thumbnail.png -q:v 2 $O/$S-thumbnail.jpg
