#!/bin/bash
# Short: Number Birdhouses – rounds 1–3: the robin lives in number 3, the blue tit in number 7, the sparrow in number 1
# ("Can you find number 3?", 3-dot pause, the house glows, the bird peeks out) (from ep/learn37_birdhouses.js, 12.0–57.0 s,
# full 16:9 frame – contains text + bubbles, so no crop)
set -e; S=2026-12-15-short-number-birdhouses; O=release/$S; mkdir -p $O
python3 ep/mix.py ep/learn37_birdhouses.js $O/audio.wav
OW=2560 OH=1440 node ep/learn37_birdhouses.js | ffmpeg -v error -y -f rawvideo -pix_fmt rgba -s 2560x1440 -r 30 -i - -i $O/audio.wav -c:v libx264 -preset slow -tune animation -crf 12 -pix_fmt yuv420p -c:a aac -b:a 192k -shortest $O/full.mp4
ffmpeg -v error -y -ss 12.0 -t 45.0 -i $O/full.mp4 -vf "fade=in:st=0:d=0.5,fade=out:st=44.0:d=1" -af "afade=in:st=0:d=0.5,afade=out:st=43.5:d=1.5" -c:v libx264 -preset slow -tune animation -crf 12 -pix_fmt yuv420p -c:a aac -b:a 192k $O/src.mp4
python3 tools/short.py $O/src.mp4 $O/$S.mp4 --title "Number Birdhouses" --sub "Can you find the number?" --colors "#fff4e6,#e8590c" --thumb-at 6.5
rm -f $O/full.mp4 $O/src.mp4 $O/audio.wav $O/*.bg.png
