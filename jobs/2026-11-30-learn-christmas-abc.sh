#!/bin/bash
# Learning series #23 – ABC #7: Christmas ABC with Little Truck Toet (ep/learn23_christmas_abc.js: Toet drives into a snowy Christmas
# market street at soft blue dusk – wooden market huts with snowy roofs and lit counters, fairy-light garland, big decorated tree with
# a star; per letter 5 s: alphabet strip, letter block with a holly sprig, picture card with a gently moving original drawing, word card;
# A Advent calendar … S Santa (own design) … Z Zzz; recap A–Z, "Merry Christmas!", Toet rolls away before the subscribe pill;
# new music christmasabc_long: D-major 6/8 lilt – glockenspiel lead, alto-flute countermelody, pizzicato, upright bass, sleigh-bell shimmer)
set -e; S=2026-11-30-learn-christmas-abc; O=release/$S; mkdir -p $O
python3 ep/mix.py ep/learn23_christmas_abc.js $O/audio.wav
SUBSCRIBE=1 OW=2560 OH=1440 node ep/learn23_christmas_abc.js | ffmpeg -v error -y -f rawvideo -pix_fmt rgba -s 2560x1440 -r 30 -i - -i $O/audio.wav -c:v libx264 -preset slow -tune animation -crf 16 -pix_fmt yuv420p -c:a aac -b:a 192k -movflags +faststart -shortest $O/$S.mp4
THUMBBG=1 STILL=104.5 OW=1280 OH=720 node ep/learn23_christmas_abc.js $O/bg.png
OW=1280 OH=720 node tools/thumb2.js $O/bg.png $O/$S-thumbnail.png "Christmas ABC" "Learn the Alphabet with Little Truck Toet"
ffmpeg -v error -y -i $O/$S-thumbnail.png -q:v 2 $O/$S-thumbnail.jpg
rm -f $O/audio.wav $O/bg.png
