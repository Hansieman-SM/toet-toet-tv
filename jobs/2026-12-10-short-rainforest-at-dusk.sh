#!/bin/bash
# Short: Rainforest at Dusk – the sloth waves hello, the baby monkey swings, the frog puffs its throat, the hummingbird darts between
# the flowers and a soft drizzle starts (from ep/rainforest.js, T0=30, 50 s; no text in the source, full 16:9 frame)
set -e; S=2026-12-10-short-rainforest-at-dusk; O=release/$S; mkdir -p $O
python3 ep/rainforest_music.py $O/music.wav 50
FADEIN=1 FADEOUT=1 DUR=50 T0=30 OW=2560 OH=1440 node ep/rainforest.js | ffmpeg -v error -y -f rawvideo -pix_fmt rgba -s 2560x1440 -r 30 -i - -i $O/music.wav -map 0:v -map 1:a -af "afade=out:st=46:d=4" -c:v libx264 -preset slow -tune animation -crf 12 -pix_fmt yuv420p -c:a aac -b:a 192k -shortest $O/src.mp4
python3 tools/short.py $O/src.mp4 $O/$S.mp4 --title "Rainforest at Dusk" --sub "Calm jungle friends!" --colors "#f6eefc,#5c6fb0" --thumb-at 12
rm -f $O/src.mp4 $O/music.wav $O/*.bg.png
