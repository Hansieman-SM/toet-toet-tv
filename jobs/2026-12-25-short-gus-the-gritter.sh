#!/bin/bash
# Short: Gus the Gritter – whoosh, sand on the ice: One! Two! Three! "Is Gus's hopper full or empty?" … "Empty!"
# (from ep/en33_gritter.js, 49.8 s + 52.5 s = shots 2–3, full 16:9 frame – contains text + bubbles, so no crop)
set -e; S=2026-12-25-short-gus-the-gritter; O=release/$S; T=$(mktemp -d); mkdir -p $O
python3 ep/mix.py ep/en33_gritter.js $T/audio.wav
OW=2560 OH=1440 node ep/en33_gritter.js | ffmpeg -v error -y -f rawvideo -pix_fmt rgba -s 2560x1440 -r 30 -i - -i $T/audio.wav -c:v libx264 -preset slow -tune animation -crf 12 -pix_fmt yuv420p -c:a aac -b:a 192k -shortest $T/full.mp4
ffmpeg -v error -y -ss 49.8 -t 52.5 -i $T/full.mp4 -vf "fade=in:st=0:d=0.5,fade=out:st=51.5:d=1" -af "afade=in:st=0:d=0.5,afade=out:st=51.0:d=1.5" -c:v libx264 -preset slow -tune animation -crf 12 -pix_fmt yuv420p -c:a aac -b:a 192k $T/src.mp4
python3 tools/short.py $T/src.mp4 $T/$S.mp4 --title "Gus the Gritter" --sub "Full or empty? Count with Toet!" --colors "#fff4e6,#f76707" --thumb-at 18.5
cp $T/$S.mp4 $T/$S-thumbnail.jpg $O/
