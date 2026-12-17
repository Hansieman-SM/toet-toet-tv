#!/bin/bash
# Short: 10 Little Polar Bears – count 1 to 6 with Little Truck Toet (cubs swim in, climb out and shake off the water, tray + numerals + words)
# (from ep/learn39_polarbears.js, 13.8–57.8 s, full 16:9 frame – contains text + speech bubbles, so no crop)
set -e; S=2026-12-17-short-10-little-polar-bears; O=release/$S; mkdir -p $O
python3 ep/mix.py ep/learn39_polarbears.js $O/audio.wav
OW=2560 OH=1440 node ep/learn39_polarbears.js | ffmpeg -v error -y -f rawvideo -pix_fmt rgba -s 2560x1440 -r 30 -i - -i $O/audio.wav -c:v libx264 -preset slow -tune animation -crf 12 -pix_fmt yuv420p -c:a aac -b:a 192k -shortest $O/full.mp4
ffmpeg -v error -y -ss 13.8 -t 44.0 -i $O/full.mp4 -vf "fade=in:st=0:d=0.5,fade=out:st=43.0:d=1" -af "afade=in:st=0:d=0.5,afade=out:st=42.5:d=1.5" -c:v libx264 -preset slow -tune animation -crf 12 -pix_fmt yuv420p -c:a aac -b:a 192k $O/src.mp4
python3 tools/short.py $O/src.mp4 $O/$S.mp4 --title "10 Little Polar Bears" --sub "Count with Little Truck Toet!" --colors "#e7f5ff,#1971c2" --thumb-at 32.5
rm -f $O/full.mp4 $O/src.mp4 $O/audio.wav $O/*.bg.png
