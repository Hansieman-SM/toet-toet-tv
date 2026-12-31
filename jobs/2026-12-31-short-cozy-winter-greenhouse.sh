#!/bin/bash
# Short: Cozy Winter Greenhouse – the hedgehog waters the tulips and they open, the bunny sleeps in its pot, butterflies drift by,
# and Little Truck Toet drives up outside with a flower pot and stops to say hello (a heart floats up)
# (from ep/greenhouse.js, T0=4, 46 s; no text in the source, full 16:9 frame)
set -e; S=2026-12-31-short-cozy-winter-greenhouse; O=release/$S; T=$(mktemp -d); mkdir -p $O
python3 ep/greenhouse_music.py $T/music.wav 46
FADEIN=1 FADEOUT=1 DUR=46 T0=4 OW=2560 OH=1440 node ep/greenhouse.js | ffmpeg -v error -y -f rawvideo -pix_fmt rgba -s 2560x1440 -r 30 -i - -i $T/music.wav -map 0:v -map 1:a -af "afade=out:st=42:d=4" -c:v libx264 -preset slow -tune animation -crf 12 -pix_fmt yuv420p -c:a aac -b:a 192k -shortest $T/src.mp4
python3 tools/short.py $T/src.mp4 $T/$S.mp4 --title "Cozy Winter Greenhouse" --sub "A calm moment with Little Truck Toet" --colors "#f0faf2,#2f7d4f" --thumb-at 24
cp $T/$S.mp4 $T/$S-thumbnail.jpg $O/
