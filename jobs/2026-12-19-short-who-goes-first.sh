#!/bin/bash
# Short: Who Goes First? – Boris is fourth, Mouse is fifth, then all five sleds together
# (from ep/en30_whofirst.js, 75.2 s + 41.4 s, full 16:9 frame – contains text + bubbles, so no crop)
set -e; S=2026-12-19-short-who-goes-first; O=release/$S; T=$(mktemp -d); mkdir -p $O
python3 ep/mix.py ep/en30_whofirst.js $T/audio.wav
OW=2560 OH=1440 node ep/en30_whofirst.js | ffmpeg -v error -y -f rawvideo -pix_fmt rgba -s 2560x1440 -r 30 -i - -i $T/audio.wav -c:v libx264 -preset slow -tune animation -crf 12 -pix_fmt yuv420p -c:a aac -b:a 192k -shortest $T/full.mp4
ffmpeg -v error -y -ss 75.2 -t 41.4 -i $T/full.mp4 -vf "fade=in:st=0:d=0.5,fade=out:st=40.4:d=1" -af "afade=in:st=0:d=0.5,afade=out:st=39.9:d=1.5" -c:v libx264 -preset slow -tune animation -crf 12 -pix_fmt yuv420p -c:a aac -b:a 192k $T/src.mp4
python3 tools/short.py $T/src.mp4 $T/$S.mp4 --title "Who Goes First?" --sub "Waiting in line!" --colors "#d0ebff,#1c7ed6" --thumb-at 35
cp $T/$S.mp4 $T/$S-thumbnail.jpg $O/
