#!/bin/bash
# Short: Loud or Quiet? – Leo's drum BOOM (LOUD!), Ella's tiny bell ting (quiet…), Boris's party horn (LOUD!) with Pip asleep in the nest
# (from ep/en36_loudquiet.js, 26.8 s + 47.0 s, full 16:9 frame – contains text + bubbles, so no crop)
set -e; S=2026-12-30-short-loud-or-quiet; O=release/$S; T=$(mktemp -d); mkdir -p $O
python3 ep/mix.py ep/en36_loudquiet.js $T/audio.wav
OW=2560 OH=1440 node ep/en36_loudquiet.js | ffmpeg -v error -y -f rawvideo -pix_fmt rgba -s 2560x1440 -r 30 -i - -i $T/audio.wav -c:v libx264 -preset slow -tune animation -crf 12 -pix_fmt yuv420p -c:a aac -b:a 192k -shortest $T/full.mp4
ffmpeg -v error -y -ss 26.8 -t 47.0 -i $T/full.mp4 -vf "fade=in:st=0:d=0.5,fade=out:st=46.0:d=1" -af "afade=in:st=0:d=0.5,afade=out:st=45.5:d=1.5" -c:v libx264 -preset slow -tune animation -crf 12 -pix_fmt yuv420p -c:a aac -b:a 192k $T/src.mp4
python3 tools/short.py $T/src.mp4 $T/$S.mp4 --title "Loud or Quiet?" --sub "Listen with The Big Four!" --colors "#f3f0ff,#5f3dc4" --thumb-at 10.6
cp $T/$S.mp4 $T/$S-thumbnail.jpg $O/
