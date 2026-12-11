#!/bin/bash
# Short: 10 Little Reindeer – count 1 to 6 with Little Truck Toet (reindeer trot down the snowy hill one by one, tray + numerals + words)
# (from ep/learn33_reindeer.js, 13.8–57.8 s, full 16:9 frame – contains text + speech bubbles, so no crop)
set -e; S=2026-12-11-short-10-little-reindeer; O=release/$S; mkdir -p $O
python3 ep/mix.py ep/learn33_reindeer.js $O/audio.wav
OW=2560 OH=1440 node ep/learn33_reindeer.js | ffmpeg -v error -y -f rawvideo -pix_fmt rgba -s 2560x1440 -r 30 -i - -i $O/audio.wav -c:v libx264 -preset slow -tune animation -crf 12 -pix_fmt yuv420p -c:a aac -b:a 192k -shortest $O/full.mp4
ffmpeg -v error -y -ss 13.8 -t 44.0 -i $O/full.mp4 -vf "fade=in:st=0:d=0.5,fade=out:st=43.0:d=1" -af "afade=in:st=0:d=0.5,afade=out:st=42.5:d=1.5" -c:v libx264 -preset slow -tune animation -crf 12 -pix_fmt yuv420p -c:a aac -b:a 192k $O/src.mp4
python3 tools/short.py $O/src.mp4 $O/$S.mp4 --title "10 Little Reindeer" --sub "Count with Little Truck Toet!" --colors "#f8f0fc,#ae3ec9" --thumb-at 18.5
rm -f $O/full.mp4 $O/src.mp4 $O/audio.wav $O/*.bg.png
