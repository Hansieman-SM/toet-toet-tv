#!/bin/bash
# Short: Who Says Quack? – The Big Four and Pip the chick listen at the waterhole ("Quack! Quack!" – a duck) and at the big rock
# ("Baa! Baa!" – a lamb), each with "Who says …?" + 3-dot pause (from ep/en22_tweet.js, 26.0–64.0 s, full 16:9 frame – contains text +
# speech bubbles, so no crop)
set -e; S=2026-12-05-short-who-says-quack; O=release/$S; mkdir -p $O
python3 ep/mix.py ep/en22_tweet.js $O/audio.wav
OW=2560 OH=1440 node ep/en22_tweet.js | ffmpeg -v error -y -f rawvideo -pix_fmt rgba -s 2560x1440 -r 30 -i - -i $O/audio.wav -c:v libx264 -preset slow -tune animation -crf 12 -pix_fmt yuv420p -c:a aac -b:a 192k -shortest $O/full.mp4
ffmpeg -v error -y -ss 26.0 -t 38 -i $O/full.mp4 -vf "fade=in:st=0:d=0.5,fade=out:st=37:d=1" -af "afade=in:st=0:d=0.5,afade=out:st=36.5:d=1.5" -c:v libx264 -preset slow -tune animation -crf 12 -pix_fmt yuv420p -c:a aac -b:a 192k $O/src.mp4
python3 tools/short.py $O/src.mp4 $O/$S.mp4 --title "Who Says Quack?" --sub "Animal sounds with The Big Four" --colors "#eef7ff,#1c7ed6" --thumb-at 12.6
rm -f $O/full.mp4 $O/src.mp4 $O/audio.wav $O/*.bg.png
