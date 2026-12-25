#!/bin/bash
# Short: Home ABC – A is for Armchair, B is for Bed, C is for Clock … I is for Iron (The Big Four in a cosy living room)
# (from ep/learn47_home_abc.js, 12.0 s + 45.0 s, full 16:9 frame – contains text + bubbles, so no crop)
set -e; S=2026-12-25-short-home-abc; O=release/$S; T=$(mktemp -d); mkdir -p $O
python3 ep/mix.py ep/learn47_home_abc.js $T/audio.wav
OW=2560 OH=1440 node ep/learn47_home_abc.js | ffmpeg -v error -y -f rawvideo -pix_fmt rgba -s 2560x1440 -r 30 -i - -i $T/audio.wav -c:v libx264 -preset slow -tune animation -crf 12 -pix_fmt yuv420p -c:a aac -b:a 192k -shortest $T/full.mp4
ffmpeg -v error -y -ss 12.0 -t 45.0 -i $T/full.mp4 -vf "fade=in:st=0:d=0.5,fade=out:st=44.0:d=1" -af "afade=in:st=0:d=0.5,afade=out:st=43.5:d=1.5" -c:v libx264 -preset slow -tune animation -crf 12 -pix_fmt yuv420p -c:a aac -b:a 192k $T/src.mp4
python3 tools/short.py $T/src.mp4 $T/$S.mp4 --title "Home ABC" --sub "Armchair, Bed, Clock … at home!" --colors "#ebfbee,#2b8a3e" --thumb-at 33.4
cp $T/$S.mp4 $T/$S-thumbnail.jpg $O/
