#!/bin/bash
# Short: Sleepy Night Train – the conductor mouse waves, the owl turns a page, the lamb yawns, the bear cub waves with his teddy,
# the bunny nods off while the train rolls past the cottage, windmill, sleeping duck, owl tree, deer family and the snowman
# (from ep/nighttrain.js, T0=0, 46 s; no text in the source, full 16:9 frame)
set -e; S=2026-12-21-short-sleepy-night-train; O=release/$S; mkdir -p $O
python3 ep/nighttrain_music.py $O/music.wav 46
FADEIN=1 FADEOUT=1 DUR=46 T0=0 OW=2560 OH=1440 node ep/nighttrain.js | ffmpeg -v error -y -f rawvideo -pix_fmt rgba -s 2560x1440 -r 30 -i - -i $O/music.wav -map 0:v -map 1:a -af "afade=out:st=42:d=4" -c:v libx264 -preset slow -tune animation -crf 12 -pix_fmt yuv420p -c:a aac -b:a 192k -shortest $O/src.mp4
python3 tools/short.py $O/src.mp4 $O/$S.mp4 --title "Sleepy Night Train" --sub "Calm train ride for little ones!" --colors "#e9e2f7,#4b4f94" --thumb-at 14
rm -f $O/src.mp4 $O/music.wav $O/*.bg.png
