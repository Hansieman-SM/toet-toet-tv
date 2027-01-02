#!/bin/bash
# Short: Letter Hunt! – "Can you find the letter H?" … "H is for House!", S is for Snowman, T is for Tree (Little Truck Toet in a snowy
# village picture) (from ep/learn55_letters.js 14.0 s + 48.0 s, full 16:9 frame – letters + text, no crop)
set -e; S=2027-01-02-short-letter-hunt; O=release/$S; T=$(mktemp -d); mkdir -p $O
python3 ep/mix.py ep/learn55_letters.js $T/audio.wav
OW=2560 OH=1440 node ep/learn55_letters.js | ffmpeg -v error -y -f rawvideo -pix_fmt rgba -s 2560x1440 -r 30 -i - -i $T/audio.wav -c:v libx264 -preset slow -tune animation -crf 12 -pix_fmt yuv420p -c:a aac -b:a 192k -shortest $T/full.mp4
ffmpeg -v error -y -ss 14.0 -t 48.0 -i $T/full.mp4 -vf "fade=in:st=0:d=0.5,fade=out:st=47.0:d=1" -af "afade=in:st=0:d=0.5,afade=out:st=46.5:d=1.5" -c:v libx264 -preset slow -tune animation -crf 12 -pix_fmt yuv420p -c:a aac -b:a 192k $T/src.mp4
python3 tools/short.py $T/src.mp4 $T/$S.mp4 --title "Letter Hunt!" --sub "Can you find the letters?" --colors "#e7f5ff,#1c7ed6" --thumb-at 9.0
cp $T/$S.mp4 $T/$S-thumbnail.jpg $O/
