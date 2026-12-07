#!/bin/bash
# Short: 10 Gingerbread Cookies – count 1 to 5 with The Big Four as gingerbread friends hop out of the little oven onto the shelf
# (from ep/learn30_gingerbread.js, 13.0–54.0 s, full 16:9 frame – contains text + speech bubbles, so no crop)
set -e; S=2026-12-07-short-10-gingerbread-cookies; O=release/$S; mkdir -p $O
python3 ep/mix.py ep/learn30_gingerbread.js $O/audio.wav
OW=2560 OH=1440 node ep/learn30_gingerbread.js | ffmpeg -v error -y -f rawvideo -pix_fmt rgba -s 2560x1440 -r 30 -i - -i $O/audio.wav -c:v libx264 -preset slow -tune animation -crf 12 -pix_fmt yuv420p -c:a aac -b:a 192k -shortest $O/full.mp4
ffmpeg -v error -y -ss 13.0 -t 41.0 -i $O/full.mp4 -vf "fade=in:st=0:d=0.5,fade=out:st=40.0:d=1" -af "afade=in:st=0:d=0.5,afade=out:st=39.5:d=1.5" -c:v libx264 -preset slow -tune animation -crf 12 -pix_fmt yuv420p -c:a aac -b:a 192k $O/src.mp4
python3 tools/short.py $O/src.mp4 $O/$S.mp4 --title "10 Gingerbread Cookies" --sub "Count along with The Big Four!" --colors "#fff4ea,#b5541c" --thumb-at 26.6
rm -f $O/full.mp4 $O/src.mp4 $O/audio.wav $O/*.bg.png
