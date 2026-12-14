#!/bin/bash
# Short: Sleepy Harbour – little fish jump and leave rings, the seal on the buoy claps its flippers, the otter floats with its shell,
# the tugboat puffs soft steam rings and the crab walks along the pier (from ep/harbour.js, T0=14, 46 s; no text in the source,
# full 16:9 frame)
set -e; S=2026-12-14-short-sleepy-harbour; O=release/$S; mkdir -p $O
python3 ep/harbour_music.py $O/music.wav 46
FADEIN=1 FADEOUT=1 DUR=46 T0=14 OW=2560 OH=1440 node ep/harbour.js | ffmpeg -v error -y -f rawvideo -pix_fmt rgba -s 2560x1440 -r 30 -i - -i $O/music.wav -map 0:v -map 1:a -af "afade=out:st=42:d=4" -c:v libx264 -preset slow -tune animation -crf 12 -pix_fmt yuv420p -c:a aac -b:a 192k -shortest $O/src.mp4
python3 tools/short.py $O/src.mp4 $O/$S.mp4 --title "Sleepy Harbour" --sub "Calm sea friends!" --colors "#f6eefc,#5c6fb0" --thumb-at 11
rm -f $O/src.mp4 $O/music.wav $O/*.bg.png
