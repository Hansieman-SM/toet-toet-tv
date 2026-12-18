#!/bin/bash
# Learning series #40 (THEMES #38) – Can You Find It? (December): Santa's Lost Things with The Big Four (ep/learn40_santalost.js).
# One big look-and-find picture on a snowy Christmas night: Santa (own design) lost his hat, bell, boot, lantern, mitten and sack;
# "Can you find the HAT?" + picture hint + 3-dot pause, a round light on the thing, the word, it floats to Santa who puts it on.
# New music santalost_long (lib/audio_santalost.py): cor anglais lead, bowed psaltery pad, ice-harp arpeggios.
set -e; S=2026-12-18-learn-santas-lost-things; O=release/$S; T=$(mktemp -d); mkdir -p $O
python3 ep/mix.py ep/learn40_santalost.js $T/audio.wav
SUBSCRIBE=1 OW=2560 OH=1440 node ep/learn40_santalost.js | ffmpeg -v error -y -f rawvideo -pix_fmt rgba -s 2560x1440 -r 30 -i - -i $T/audio.wav -c:v libx264 -preset slow -tune animation -crf 16 -pix_fmt yuv420p -c:a aac -b:a 192k -movflags +faststart -shortest $O/$S.mp4
THUMBBG=1 STILL=9 OW=1280 OH=720 node ep/learn40_santalost.js $T/bg.png
OW=1280 OH=720 node tools/thumb2.js $T/bg.png $O/$S-thumbnail.png "Santa's Lost Things" "Can You Find It?"
ffmpeg -v error -y -i $O/$S-thumbnail.png -q:v 2 $O/$S-thumbnail.jpg
