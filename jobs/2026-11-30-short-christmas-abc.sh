#!/bin/bash
# Short: Christmas ABC – A Advent calendar … I Icicles with Little Truck Toet at the snowy Christmas market (letter blocks + picture
# cards + word cards; from ep/learn23_christmas_abc.js, 11.0–56.0 s, full 16:9 frame – contains text + speech bubbles, so no crop)
set -e; S=2026-11-30-short-christmas-abc; O=release/$S; mkdir -p $O
python3 ep/mix.py ep/learn23_christmas_abc.js $O/audio.wav
OW=2560 OH=1440 node ep/learn23_christmas_abc.js | ffmpeg -v error -y -f rawvideo -pix_fmt rgba -s 2560x1440 -r 30 -i - -i $O/audio.wav -c:v libx264 -preset slow -tune animation -crf 12 -pix_fmt yuv420p -c:a aac -b:a 192k -shortest $O/full.mp4
ffmpeg -v error -y -ss 11.0 -t 45 -i $O/full.mp4 -vf "fade=in:st=0:d=0.5,fade=out:st=44:d=1" -af "afade=in:st=0:d=0.5,afade=out:st=43.5:d=1.5" -c:v libx264 -preset slow -tune animation -crf 12 -pix_fmt yuv420p -c:a aac -b:a 192k $O/src.mp4
python3 tools/short.py $O/src.mp4 $O/$S.mp4 --title "Christmas ABC" --sub "A, B, C with Little Truck Toet!" --colors "#fff5f5,#c1121f" --thumb-at 3.5
rm -f $O/full.mp4 $O/src.mp4 $O/audio.wav $O/*.bg.png
