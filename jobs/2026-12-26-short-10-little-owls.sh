#!/bin/bash
# Short: 10 Little Owls – owls 1–6 glide in from the moon, land on the snowy bough and hoot (tray of 10, numerals + words)
# (from ep/learn48_owls.js, 14.0 s + 44.6 s, full 16:9 frame – contains text + bubbles, so no crop)
set -e; S=2026-12-26-short-10-little-owls; O=release/$S; T=$(mktemp -d); mkdir -p $O
python3 ep/mix.py ep/learn48_owls.js $T/audio.wav
OW=2560 OH=1440 node ep/learn48_owls.js | ffmpeg -v error -y -f rawvideo -pix_fmt rgba -s 2560x1440 -r 30 -i - -i $T/audio.wav -c:v libx264 -preset slow -tune animation -crf 12 -pix_fmt yuv420p -c:a aac -b:a 192k -shortest $T/full.mp4
ffmpeg -v error -y -ss 14.0 -t 44.6 -i $T/full.mp4 -vf "fade=in:st=0:d=0.5,fade=out:st=43.6:d=1" -af "afade=in:st=0:d=0.5,afade=out:st=43.1:d=1.5" -c:v libx264 -preset slow -tune animation -crf 12 -pix_fmt yuv420p -c:a aac -b:a 192k $T/src.mp4
python3 tools/short.py $T/src.mp4 $T/$S.mp4 --title "10 Little Owls" --sub "Count with The Big Four!" --colors "#edf2ff,#4c56d8" --thumb-at 18.4
cp $T/$S.mp4 $T/$S-thumbnail.jpg $O/
