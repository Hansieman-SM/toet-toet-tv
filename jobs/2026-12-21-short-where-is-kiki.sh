#!/bin/bash
# Short: Where Is Kiki? – under the bench, in the box, on the doghouse (hint cards, 3-dot pause, spotlight, big position words)
# (from ep/learn43_whereiskiki.js, 14.0–58.8 s, full 16:9 frame – contains text + speech bubbles, so no crop)
set -e; S=2026-12-21-short-where-is-kiki; O=release/$S; mkdir -p $O
python3 ep/mix.py ep/learn43_whereiskiki.js $O/audio.wav
OW=2560 OH=1440 node ep/learn43_whereiskiki.js | ffmpeg -v error -y -f rawvideo -pix_fmt rgba -s 2560x1440 -r 30 -i - -i $O/audio.wav -c:v libx264 -preset slow -tune animation -crf 12 -pix_fmt yuv420p -c:a aac -b:a 192k -shortest $O/full.mp4
ffmpeg -v error -y -ss 14.0 -t 44.8 -i $O/full.mp4 -vf "fade=in:st=0:d=0.5,fade=out:st=43.8:d=1" -af "afade=in:st=0:d=0.5,afade=out:st=43.3:d=1.5" -c:v libx264 -preset slow -tune animation -crf 12 -pix_fmt yuv420p -c:a aac -b:a 192k $O/src.mp4
python3 tools/short.py $O/src.mp4 $O/$S.mp4 --title "Where Is Kiki?" --sub "In, on or under? Find her!" --colors "#fff4e6,#e8590c" --thumb-at 25.5
rm -f $O/full.mp4 $O/src.mp4 $O/audio.wav $O/*.bg.png
