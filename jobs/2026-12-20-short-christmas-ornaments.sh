#!/bin/bash
# Short: Christmas Ornaments – black & white for babies (cuckoo clock, glass drop with a snowy village, nutcracker, gnome)
# – from ep/bwd_ornaments.js, loop T0=48, 48 s; no text in the source, full 16:9 frame
set -e; S=2026-12-20-short-christmas-ornaments; O=release/$S; T=$(mktemp -d); mkdir -p $O
python3 ep/bwd_ornaments_music.py $T/music.wav 48
FADEIN=1 FADEOUT=1 DUR=48 T0=48 OW=2560 OH=1440 node ep/bwd_ornaments.js | ffmpeg -v error -y -f rawvideo -pix_fmt rgba -s 2560x1440 -r 30 -i - -i $T/music.wav -map 0:v -map 1:a -af "afade=out:st=44:d=4" -c:v libx264 -preset slow -tune animation -crf 12 -pix_fmt yuv420p -c:a aac -b:a 192k -shortest $T/src.mp4
python3 tools/short.py $T/src.mp4 $T/$S.mp4 --title "Christmas Ornaments" --sub "Black & white for babies" --colors "#f2f2f2,#3a3a3a" --thumb-at 30
cp $T/$S.mp4 $T/$S-thumbnail.jpg $O/
