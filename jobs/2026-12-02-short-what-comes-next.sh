#!/bin/bash
# Short: What Comes Next? – Leo's red–yellow flag bunting and Nico's blue–green paper chain with "What comes next?" + 3-dot pauses
# (from ep/en20_patterns.js, 19.2–64.2 s, full 16:9 frame – contains text + speech bubbles, so no crop)
set -e; S=2026-12-02-short-what-comes-next; O=release/$S; mkdir -p $O
python3 ep/mix.py ep/en20_patterns.js $O/audio.wav
OW=2560 OH=1440 node ep/en20_patterns.js | ffmpeg -v error -y -f rawvideo -pix_fmt rgba -s 2560x1440 -r 30 -i - -i $O/audio.wav -c:v libx264 -preset slow -tune animation -crf 12 -pix_fmt yuv420p -c:a aac -b:a 192k -shortest $O/full.mp4
ffmpeg -v error -y -ss 19.2 -t 45 -i $O/full.mp4 -vf "fade=in:st=0:d=0.5,fade=out:st=44:d=1" -af "afade=in:st=0:d=0.5,afade=out:st=43.5:d=1.5" -c:v libx264 -preset slow -tune animation -crf 12 -pix_fmt yuv420p -c:a aac -b:a 192k $O/src.mp4
python3 tools/short.py $O/src.mp4 $O/$S.mp4 --title "What Comes Next?" --sub "Patterns with Leo & Nico!" --colors "#fff9db,#e8590c" --thumb-at 12.5
rm -f $O/full.mp4 $O/src.mp4 $O/audio.wav $O/*.bg.png
