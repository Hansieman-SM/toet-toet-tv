#!/bin/bash
# Short: Max the Tow Truck – Max lowers his hook, "Pull! One! Two! Three!" – POP, Lulu is free, "Is Max pushing or pulling?" – "Pulling!",
# thank you (from ep/en25_max.js, 49.0–91.0 s, full 16:9 frame – contains text + bubbles, so no crop)
set -e; S=2026-12-11-short-max-the-tow-truck; O=release/$S; mkdir -p $O
python3 ep/mix.py ep/en25_max.js $O/audio.wav
OW=2560 OH=1440 node ep/en25_max.js | ffmpeg -v error -y -f rawvideo -pix_fmt rgba -s 2560x1440 -r 30 -i - -i $O/audio.wav -c:v libx264 -preset slow -tune animation -crf 12 -pix_fmt yuv420p -c:a aac -b:a 192k -shortest $O/full.mp4
ffmpeg -v error -y -ss 49.0 -t 42.0 -i $O/full.mp4 -vf "fade=in:st=0:d=0.5,fade=out:st=41.0:d=1" -af "afade=in:st=0:d=0.5,afade=out:st=40.5:d=1.5" -c:v libx264 -preset slow -tune animation -crf 12 -pix_fmt yuv420p -c:a aac -b:a 192k $O/src.mp4
python3 tools/short.py $O/src.mp4 $O/$S.mp4 --title "Max the Tow Truck" --sub "Push or pull?" --colors "#fff4e6,#e8590c" --thumb-at 29.6
rm -f $O/full.mp4 $O/src.mp4 $O/audio.wav $O/*.bg.png
