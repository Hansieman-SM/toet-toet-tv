#!/bin/bash
# Short: Dancing Fruit Friends – in the cosy snowy-day kitchen the pear, the grapes and the banana take turns for a little dance
# (soft hops, arms up, happy eyes) while the kitten sleeps on the windowsill and the little blue bird pecks at the feeder
# (from ep/fruitbowl.js, T0=24, 55 s; no text in the source, full 16:9 frame)
set -e; S=2026-12-03-short-dancing-fruit-friends; O=release/$S; mkdir -p $O
python3 ep/fruitbowl_music.py $O/music.wav 55
FADEIN=1 FADEOUT=1 DUR=55 T0=24 OW=2560 OH=1440 node ep/fruitbowl.js | ffmpeg -v error -y -f rawvideo -pix_fmt rgba -s 2560x1440 -r 30 -i - -i $O/music.wav -map 0:v -map 1:a -af "afade=out:st=51:d=4" -c:v libx264 -preset slow -tune animation -crf 12 -pix_fmt yuv420p -c:a aac -b:a 192k -shortest $O/src.mp4
python3 tools/short.py $O/src.mp4 $O/$S.mp4 --title "Dancing Fruit Friends" --sub "Wiggle along with the fruit!" --colors "#fff0f3,#e8597a" --thumb-at 26
rm -f $O/src.mp4 $O/music.wav $O/*.bg.png
