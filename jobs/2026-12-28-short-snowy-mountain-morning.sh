#!/bin/bash
# Re-render 2026-12-28 (2): tools/short.py now shrinks long titles so "Snowy Mountain Morning" no longer touches the frame edge.
# Re-render 2026-12-28: the two skating bunnies now follow each other (they no longer meet in the middle of the figure-eight).
# Short: Snowy Mountain Morning – Little Truck Toet drives along the snowy mountain road, stops to say hello (a heart floats up)
# and drives on; the cable cars glide by with waving friends, bunnies skate on the frozen lake, the marmot pops up and whistles
# (from ep/mountain.js, T0=4, 46 s; no text in the source, full 16:9 frame)
set -e; S=2026-12-28-short-snowy-mountain-morning; O=release/$S; T=$(mktemp -d); mkdir -p $O
python3 ep/mountain_music.py $T/music.wav 46
FADEIN=1 FADEOUT=1 DUR=46 T0=4 OW=2560 OH=1440 node ep/mountain.js | ffmpeg -v error -y -f rawvideo -pix_fmt rgba -s 2560x1440 -r 30 -i - -i $T/music.wav -map 0:v -map 1:a -af "afade=out:st=42:d=4" -c:v libx264 -preset slow -tune animation -crf 12 -pix_fmt yuv420p -c:a aac -b:a 192k -shortest $T/src.mp4
python3 tools/short.py $T/src.mp4 $T/$S.mp4 --title "Snowy Mountain Morning" --sub "Say hello with Little Truck Toet!" --colors "#e7f0ff,#5f4fb0" --thumb-at 24
cp $T/$S.mp4 $T/$S-thumbnail.jpg $O/
