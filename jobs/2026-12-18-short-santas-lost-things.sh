#!/bin/bash
# Short: Santa's Lost Things – can you find the hat, the bell and the boot?
# (from ep/learn40_santalost.js, 15.1 s + 44.8 s, full 16:9 frame – contains text + bubbles, so no crop)
set -e; S=2026-12-18-short-santas-lost-things; O=release/$S; T=$(mktemp -d); mkdir -p $O
python3 ep/mix.py ep/learn40_santalost.js $T/audio.wav
OW=2560 OH=1440 node ep/learn40_santalost.js | ffmpeg -v error -y -f rawvideo -pix_fmt rgba -s 2560x1440 -r 30 -i - -i $T/audio.wav -c:v libx264 -preset slow -tune animation -crf 12 -pix_fmt yuv420p -c:a aac -b:a 192k -shortest $T/full.mp4
ffmpeg -v error -y -ss 15.1 -t 44.8 -i $T/full.mp4 -vf "fade=in:st=0:d=0.5,fade=out:st=43.8:d=1" -af "afade=in:st=0:d=0.5,afade=out:st=43.3:d=1.5" -c:v libx264 -preset slow -tune animation -crf 12 -pix_fmt yuv420p -c:a aac -b:a 192k $T/src.mp4
python3 tools/short.py $T/src.mp4 $T/$S.mp4 --title "Santa's Lost Things" --sub "Can you find them?" --colors "#fff0f0,#c1121f" --thumb-at 6.8
cp $T/$S.mp4 $T/$S-thumbnail.jpg $O/
