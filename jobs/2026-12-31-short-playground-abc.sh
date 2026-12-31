#!/bin/bash
# Short: Playground ABC – "Let's play the ABC!" then A Acorn, B Ball, C Carousel … I Icicle with Little Truck Toet and Kiki
# (from ep/learn53_playground_abc.js, 9.6 s + 46.0 s, full 16:9 frame – contains text + bubbles, so no crop)
set -e; S=2026-12-31-short-playground-abc; O=release/$S; T=$(mktemp -d); mkdir -p $O
python3 ep/mix.py ep/learn53_playground_abc.js $T/audio.wav
OW=2560 OH=1440 node ep/learn53_playground_abc.js | ffmpeg -v error -y -f rawvideo -pix_fmt rgba -s 2560x1440 -r 30 -i - -i $T/audio.wav -c:v libx264 -preset slow -tune animation -crf 12 -pix_fmt yuv420p -c:a aac -b:a 192k -shortest $T/full.mp4
ffmpeg -v error -y -ss 9.6 -t 46.0 -i $T/full.mp4 -vf "fade=in:st=0:d=0.5,fade=out:st=45.0:d=1" -af "afade=in:st=0:d=0.5,afade=out:st=44.5:d=1.5" -c:v libx264 -preset slow -tune animation -crf 12 -pix_fmt yuv420p -c:a aac -b:a 192k $T/src.mp4
python3 tools/short.py $T/src.mp4 $T/$S.mp4 --title "Playground ABC" --sub "A is for Acorn!" --colors "#ebfbee,#2b8a3e" --thumb-at 19.4
cp $T/$S.mp4 $T/$S-thumbnail.jpg $O/
