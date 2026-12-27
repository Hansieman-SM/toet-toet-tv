#!/bin/bash
# Short: Treehouse Friends – black & white for babies (mouse on the rope ladder, bear cub waving from the treehouse window,
# squirrel on the rope swing, fox asleep in the tyre swing) – from ep/bwd_treehouse.js, loop T0=96, 48 s; no text in the source, full 16:9 frame
set -e; S=2026-12-27-short-treehouse-friends; O=release/$S; T=$(mktemp -d); mkdir -p $O
python3 ep/bwd_treehouse_music.py $T/music.wav 48
FADEIN=1 FADEOUT=1 DUR=48 T0=96 OW=2560 OH=1440 node ep/bwd_treehouse.js | ffmpeg -v error -y -f rawvideo -pix_fmt rgba -s 2560x1440 -r 30 -i - -i $T/music.wav -map 0:v -map 1:a -af "afade=out:st=44:d=4" -c:v libx264 -preset slow -tune animation -crf 12 -pix_fmt yuv420p -c:a aac -b:a 192k -shortest $T/src.mp4
python3 tools/short.py $T/src.mp4 $T/$S.mp4 --title "Treehouse Friends" --sub "Black & white for babies" --colors "#f2f2f2,#3a3a3a" --thumb-at 18
cp $T/$S.mp4 $T/$S-thumbnail.jpg $O/
