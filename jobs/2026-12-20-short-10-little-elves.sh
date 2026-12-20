#!/bin/bash
# Short: 10 Little Elves – the last elf (nine, ten!) and the bell tune they play together
# (from ep/learn42_elves.js, 70.0 s + 29.8 s, full 16:9 frame – contains text + bubbles, so no crop)
set -e; S=2026-12-20-short-10-little-elves; O=release/$S; T=$(mktemp -d); mkdir -p $O
python3 ep/mix.py ep/learn42_elves.js $T/audio.wav
OW=2560 OH=1440 node ep/learn42_elves.js | ffmpeg -v error -y -f rawvideo -pix_fmt rgba -s 2560x1440 -r 30 -i - -i $T/audio.wav -c:v libx264 -preset slow -tune animation -crf 12 -pix_fmt yuv420p -c:a aac -b:a 192k -shortest $T/full.mp4
ffmpeg -v error -y -ss 70.0 -t 29.6 -i $T/full.mp4 -vf "fade=in:st=0:d=0.5,fade=out:st=28.8:d=0.8" -af "afade=in:st=0:d=0.5,afade=out:st=28.1:d=1.5" -c:v libx264 -preset slow -tune animation -crf 12 -pix_fmt yuv420p -c:a aac -b:a 192k $T/src.mp4
python3 tools/short.py $T/src.mp4 $T/$S.mp4 --title "10 Little Elves" --sub "Listen to the bells!" --colors "#ffe3e3,#2b8a3e" --thumb-at 20.6
cp $T/$S.mp4 $T/$S-thumbnail.jpg $O/
