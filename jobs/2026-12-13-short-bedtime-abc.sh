#!/bin/bash
# Short: Bedtime ABC – G is for Glow stars … N is for Nightcap, with Little Truck Toet at dusk (letter blocks, picture cards, word cards)
# (from ep/learn35_bedtime_abc.js, 41.0–82.0 s, full 16:9 frame – contains text + speech bubbles, so no crop)
set -e; S=2026-12-13-short-bedtime-abc; O=release/$S; mkdir -p $O
python3 ep/mix.py ep/learn35_bedtime_abc.js $O/audio.wav
OW=2560 OH=1440 node ep/learn35_bedtime_abc.js | ffmpeg -v error -y -f rawvideo -pix_fmt rgba -s 2560x1440 -r 30 -i - -i $O/audio.wav -c:v libx264 -preset slow -tune animation -crf 12 -pix_fmt yuv420p -c:a aac -b:a 192k -shortest $O/full.mp4
ffmpeg -v error -y -ss 41.0 -t 41.0 -i $O/full.mp4 -vf "fade=in:st=0:d=0.5,fade=out:st=40.0:d=1" -af "afade=in:st=0:d=0.5,afade=out:st=39.5:d=1.5" -c:v libx264 -preset slow -tune animation -crf 12 -pix_fmt yuv420p -c:a aac -b:a 192k $O/src.mp4
python3 tools/short.py $O/src.mp4 $O/$S.mp4 --title "Bedtime ABC" --sub "Sleepy letters with Toet!" --colors "#f3f0ff,#5f3dc4" --thumb-at 28.2
rm -f $O/full.mp4 $O/src.mp4 $O/audio.wav $O/*.bg.png
