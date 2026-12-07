#!/bin/bash
# Short: Twinkly Christmas Tree – the toy train circles the twinkling tree, a little mouse peeks out of a present, the puppy wags its
# tail and the kitten sleeps by the fire (from ep/xmastree.js, T0=24, 50 s; no text in the source, full 16:9 frame)
set -e; S=2026-12-07-short-twinkly-christmas-tree; O=release/$S; mkdir -p $O
python3 ep/xmastree_music.py $O/music.wav 50
FADEIN=1 FADEOUT=1 DUR=50 T0=24 OW=2560 OH=1440 node ep/xmastree.js | ffmpeg -v error -y -f rawvideo -pix_fmt rgba -s 2560x1440 -r 30 -i - -i $O/music.wav -map 0:v -map 1:a -af "afade=out:st=46:d=4" -c:v libx264 -preset slow -tune animation -crf 12 -pix_fmt yuv420p -c:a aac -b:a 192k -shortest $O/src.mp4
python3 tools/short.py $O/src.mp4 $O/$S.mp4 --title "Twinkly Christmas Tree" --sub "Calm Christmas magic!" --colors "#f3efff,#6b5fb5" --thumb-at 10
rm -f $O/src.mp4 $O/music.wav $O/*.bg.png
