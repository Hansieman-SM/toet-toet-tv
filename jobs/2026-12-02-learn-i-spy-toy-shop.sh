#!/bin/bash
# Learning series #25 (THEMES #23) – Can You Find It? (December): I Spy in the Toy Shop Window with Little Truck Toet (ep/learn25_ispy.js:
# snowy December evening at soft dusk, Toet (electric) parks in front of a cosy brick toy shop – striped snowy awning, fairy lights,
# 'TOY SHOP' sign, green door with a wreath, warm street lamp; behind the lit window three shelves with twelve own-design toys.
# Per round (13 s): silhouette picture card + "Can you find the TRAIN?", slow 3-dot pause, the shop dims and a golden spotlight finds
# the toy, it wiggles with its own sound, the card turns into the coloured toy + word, big word at the top, Toet hops and beeps.
# Seven rounds (train, teddy bear, rocket, duck, robot, drum, ball), recap, toy wiggle dance, bye-bye, Toet rolls away before the
# subscribe pill appears; new music ispy_long: wind-up music-box lead, glockenspiel echo canon, muted strings, pizzicato, clock tick-tock, 4/4 in G)
set -e; S=2026-12-02-learn-i-spy-toy-shop; O=release/$S; mkdir -p $O
python3 ep/mix.py ep/learn25_ispy.js $O/audio.wav
SUBSCRIBE=1 OW=2560 OH=1440 node ep/learn25_ispy.js | ffmpeg -v error -y -f rawvideo -pix_fmt rgba -s 2560x1440 -r 30 -i - -i $O/audio.wav -c:v libx264 -preset slow -tune animation -crf 16 -pix_fmt yuv420p -c:a aac -b:a 192k -movflags +faststart -shortest $O/$S.mp4
THUMBBG=1 STILL=40 OW=1280 OH=720 node ep/learn25_ispy.js $O/bg.png
OW=1280 OH=720 node tools/thumb2.js $O/bg.png $O/$S-thumbnail.png "I Spy in the Toy Shop" "Can You Find It? with Little Truck Toet"
ffmpeg -v error -y -i $O/$S-thumbnail.png -q:v 2 $O/$S-thumbnail.jpg
rm -f $O/audio.wav $O/bg.png
