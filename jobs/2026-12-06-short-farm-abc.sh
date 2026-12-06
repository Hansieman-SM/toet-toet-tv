#!/bin/bash
# Short: Farm ABC – A is for Alpaca … H is for Hen, with Little Truck Toet on the snowy farm (letter blocks, picture cards, word cards)
# (from ep/learn29_farm_abc.js, 11.0–52.0 s, full 16:9 frame – contains text + speech bubbles, so no crop)
set -e; S=2026-12-06-short-farm-abc; O=release/$S; mkdir -p $O
python3 ep/mix.py ep/learn29_farm_abc.js $O/audio.wav
OW=2560 OH=1440 node ep/learn29_farm_abc.js | ffmpeg -v error -y -f rawvideo -pix_fmt rgba -s 2560x1440 -r 30 -i - -i $O/audio.wav -c:v libx264 -preset slow -tune animation -crf 12 -pix_fmt yuv420p -c:a aac -b:a 192k -shortest $O/full.mp4
ffmpeg -v error -y -ss 11.0 -t 41.0 -i $O/full.mp4 -vf "fade=in:st=0:d=0.5,fade=out:st=40.0:d=1" -af "afade=in:st=0:d=0.5,afade=out:st=39.5:d=1.5" -c:v libx264 -preset slow -tune animation -crf 12 -pix_fmt yuv420p -c:a aac -b:a 192k $O/src.mp4
python3 tools/short.py $O/src.mp4 $O/$S.mp4 --title "Farm ABC" --sub "A, B, C on the farm with Little Truck Toet!" --colors "#fff3e6,#b5541c" --thumb-at 12.6
rm -f $O/full.mp4 $O/src.mp4 $O/audio.wav $O/*.bg.png
