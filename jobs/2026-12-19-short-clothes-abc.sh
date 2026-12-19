#!/bin/bash
# Short: Clothes ABC – letters R to Z (Raincoat, Socks, T-shirt, Underpants … Zipper)
# (from ep/learn41_clothes_abc.js, 96.0 s + 45.2 s, full 16:9 frame – contains text + bubbles, so no crop)
set -e; S=2026-12-19-short-clothes-abc; O=release/$S; T=$(mktemp -d); mkdir -p $O
python3 ep/mix.py ep/learn41_clothes_abc.js $T/audio.wav
OW=2560 OH=1440 node ep/learn41_clothes_abc.js | ffmpeg -v error -y -f rawvideo -pix_fmt rgba -s 2560x1440 -r 30 -i - -i $T/audio.wav -c:v libx264 -preset slow -tune animation -crf 12 -pix_fmt yuv420p -c:a aac -b:a 192k -shortest $T/full.mp4
ffmpeg -v error -y -ss 96.0 -t 45.2 -i $T/full.mp4 -vf "fade=in:st=0:d=0.5,fade=out:st=44.2:d=1" -af "afade=in:st=0:d=0.5,afade=out:st=43.7:d=1.5" -c:v libx264 -preset slow -tune animation -crf 12 -pix_fmt yuv420p -c:a aac -b:a 192k $T/src.mp4
python3 tools/short.py $T/src.mp4 $T/$S.mp4 --title "Clothes ABC" --sub "R, S, T … Zipper!" --colors "#ffe3e3,#e03131" --thumb-at 18.2
cp $T/$S.mp4 $T/$S-thumbnail.jpg $O/
