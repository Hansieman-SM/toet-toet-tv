#!/bin/bash
# Short: 10 Presents from Santa – Santa tosses the first six smiling presents from his sleigh onto the pile while The Big Four count 1–6
# with numeral + number word (from ep/learn22_presents.js, 14.0–56.0 s, full 16:9 frame – contains text + speech bubbles, so no crop)
set -e; S=2026-11-29-short-presents-from-santa; O=release/$S; mkdir -p $O
python3 ep/mix.py ep/learn22_presents.js $O/audio.wav
OW=2560 OH=1440 node ep/learn22_presents.js | ffmpeg -v error -y -f rawvideo -pix_fmt rgba -s 2560x1440 -r 30 -i - -i $O/audio.wav -c:v libx264 -preset slow -tune animation -crf 12 -pix_fmt yuv420p -c:a aac -b:a 192k -shortest $O/full.mp4
ffmpeg -v error -y -ss 14.0 -t 42 -i $O/full.mp4 -vf "fade=in:st=0:d=0.5,fade=out:st=41:d=1" -af "afade=in:st=0:d=0.5,afade=out:st=40.5:d=1.5" -c:v libx264 -preset slow -tune animation -crf 12 -pix_fmt yuv420p -c:a aac -b:a 192k $O/src.mp4
python3 tools/short.py $O/src.mp4 $O/$S.mp4 --title "10 Presents from Santa" --sub "Count with The Big Four!" --colors "#fff4f0,#c1121f" --thumb-at 17.5
rm -f $O/full.mp4 $O/src.mp4 $O/audio.wav $O/*.bg.png
