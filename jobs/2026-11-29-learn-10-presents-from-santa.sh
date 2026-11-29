#!/bin/bash
# Learning series #22 (THEMES #12) – Counting: 10 Presents from Santa with The Big Four (ep/learn22_presents.js: savanna at a pink-blue
# dusk, Santa (own design) hovers on his little red sleigh with one reindeer and tosses ten smiling presents out of his sack onto a 4-3-2-1
# present pyramid – tray of 10, numeral + number word, rising chime; TEN!, recap 1–10, "Thank you, Santa!" – "Merry Christmas!", the sleigh
# flies off past the moon and the camera tilts up into the starry sky; new music presents_long: swung reindeer-trot shuffle in F –
# steel tongue drum lead, upright walking bass, felt piano, brushes, sleigh-bell shimmer)
set -e; S=2026-11-29-learn-10-presents-from-santa; O=release/$S; mkdir -p $O
python3 ep/mix.py ep/learn22_presents.js $O/audio.wav
SUBSCRIBE=1 OW=2560 OH=1440 node ep/learn22_presents.js | ffmpeg -v error -y -f rawvideo -pix_fmt rgba -s 2560x1440 -r 30 -i - -i $O/audio.wav -c:v libx264 -preset slow -tune animation -crf 16 -pix_fmt yuv420p -c:a aac -b:a 192k -movflags +faststart -shortest $O/$S.mp4
THUMBBG=1 STILL=88.0 OW=1280 OH=720 node ep/learn22_presents.js $O/bg.png
OW=1280 OH=720 node tools/thumb2.js $O/bg.png $O/$S-thumbnail.png "10 Presents from Santa" "Count to 10 with The Big Four"
ffmpeg -v error -y -i $O/$S-thumbnail.png -q:v 2 $O/$S-thumbnail.jpg
rm -f $O/audio.wav $O/bg.png
