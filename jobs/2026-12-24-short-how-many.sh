#!/bin/bash
# Short: How Many? – Can you find THREE cookies? TWO carrots? FOUR bells? (number card, 3-dot pause, spotlight, counting 1-2-3)
# – The Big Four on Christmas morning (from ep/learn46_howmany.js, 14.0 s + 45.0 s = rounds 1–3, full 16:9 frame – contains text +
# bubbles, so no crop)
set -e; S=2026-12-24-short-how-many; O=release/$S; T=$(mktemp -d); mkdir -p $O
python3 ep/mix.py ep/learn46_howmany.js $T/audio.wav
OW=2560 OH=1440 node ep/learn46_howmany.js | ffmpeg -v error -y -f rawvideo -pix_fmt rgba -s 2560x1440 -r 30 -i - -i $T/audio.wav -c:v libx264 -preset slow -tune animation -crf 12 -pix_fmt yuv420p -c:a aac -b:a 192k -shortest $T/full.mp4
ffmpeg -v error -y -ss 14.0 -t 45.0 -i $T/full.mp4 -vf "fade=in:st=0:d=0.5,fade=out:st=44.0:d=1" -af "afade=in:st=0:d=0.5,afade=out:st=43.5:d=1.5" -c:v libx264 -preset slow -tune animation -crf 12 -pix_fmt yuv420p -c:a aac -b:a 192k $T/src.mp4
python3 tools/short.py $T/src.mp4 $T/$S.mp4 --title "How Many?" --sub "Count with The Big Four!" --colors "#fff4e6,#e8590c" --thumb-at 6.0
cp $T/$S.mp4 $T/$S-thumbnail.jpg $O/
