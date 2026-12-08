#!/bin/bash
# Episode (EN): Toet's Helper Friends – Iggy the Ice Machine (ep/en23_iggy.js). Snowy December afternoon: Little Truck Toet stops at a
# frozen pond where Bunny, Duckling and Little Bear (new small characters on skates) want to skate, but the ice is full of lumps –
# "Is the ice bumpy or smooth?" – "Bumpy!". Iggy the Ice Machine (new character: white/blue ELECTRIC ice resurfacer, lightning badge,
# snow tank with her name, squeegee at the back) drives over the ice three times ("One! Two! Three!"), each pass leaves a smooth shiny
# lane – "Smooth!". The friends glide in loops, recap card BUMPY / SMOOTH, thank you, bye-bye. Learning moment: opposites BUMPY/SMOOTH.
# New music iggy_long: 3/4 skating waltz in D – koto-style plucked lead, tuba bass, nylon strums, soft hand-claps, ice-bell glints.
set -e; S=2026-12-08-episode-iggy-the-ice-machine; O=release/$S; mkdir -p $O
python3 ep/mix.py ep/en23_iggy.js $O/audio.wav
SUBSCRIBE=1 OW=2560 OH=1440 node ep/en23_iggy.js | ffmpeg -v error -y -f rawvideo -pix_fmt rgba -s 2560x1440 -r 30 -i - -i $O/audio.wav -c:v libx264 -preset slow -tune animation -crf 16 -pix_fmt yuv420p -c:a aac -b:a 192k -movflags +faststart -shortest $O/$S.mp4
THUMBBG=1 STILL=88 OW=1280 OH=720 node ep/en23_iggy.js $O/bg.png
OW=1280 OH=720 node tools/thumb2.js $O/bg.png $O/$S-thumbnail.png "Iggy the Ice Machine" "Bumpy or smooth?"
ffmpeg -v error -y -i $O/$S-thumbnail.png -q:v 2 $O/$S-thumbnail.jpg
rm -f $O/audio.wav $O/bg.png
