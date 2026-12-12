#!/bin/bash
# Short: Heavy or Light? – Ella's turn on the seesaw: BUMP, Leo is stuck up high, "Who is heavy now?" – "Ella!", friends hop on
# Leo's side 1 Leo, 2 Nico, 3 Boris, 4 Mouse – balanced! (from ep/en26_seesaw.js, 61.5–100.4 s, full 16:9 frame – text + bubbles, so no crop)
set -e; S=2026-12-12-short-heavy-or-light; O=release/$S; mkdir -p $O
python3 ep/mix.py ep/en26_seesaw.js $O/audio.wav
OW=2560 OH=1440 node ep/en26_seesaw.js | ffmpeg -v error -y -f rawvideo -pix_fmt rgba -s 2560x1440 -r 30 -i - -i $O/audio.wav -c:v libx264 -preset slow -tune animation -crf 12 -pix_fmt yuv420p -c:a aac -b:a 192k -shortest $O/full.mp4
ffmpeg -v error -y -ss 61.5 -t 38.9 -i $O/full.mp4 -vf "fade=in:st=0:d=0.5,fade=out:st=37.9:d=1" -af "afade=in:st=0:d=0.5,afade=out:st=37.4:d=1.5" -c:v libx264 -preset slow -tune animation -crf 12 -pix_fmt yuv420p -c:a aac -b:a 192k $O/src.mp4
python3 tools/short.py $O/src.mp4 $O/$S.mp4 --title "Heavy or Light?" --sub "Who is heavy now?" --colors "#fff0f6,#c2255c" --thumb-at 10.8
rm -f $O/full.mp4 $O/src.mp4 $O/audio.wav $O/*.bg.png
