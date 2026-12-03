#!/bin/bash
# Short: Ocean ABC – A is for Anchor … H is for Hermit crab, with The Big Four at the seaside (porthole pictures, little copies washed onto the sand)
# (from ep/learn26_ocean_abc.js, 11.4–52.9 s, full 16:9 frame – contains text + speech bubbles, so no crop)
set -e; S=2026-12-03-short-ocean-abc; O=release/$S; mkdir -p $O
python3 ep/mix.py ep/learn26_ocean_abc.js $O/audio.wav
OW=2560 OH=1440 node ep/learn26_ocean_abc.js | ffmpeg -v error -y -f rawvideo -pix_fmt rgba -s 2560x1440 -r 30 -i - -i $O/audio.wav -c:v libx264 -preset slow -tune animation -crf 12 -pix_fmt yuv420p -c:a aac -b:a 192k -shortest $O/full.mp4
ffmpeg -v error -y -ss 11.4 -t 41.5 -i $O/full.mp4 -vf "fade=in:st=0:d=0.5,fade=out:st=40.5:d=1" -af "afade=in:st=0:d=0.5,afade=out:st=40:d=1.5" -c:v libx264 -preset slow -tune animation -crf 12 -pix_fmt yuv420p -c:a aac -b:a 192k $O/src.mp4
python3 tools/short.py $O/src.mp4 $O/$S.mp4 --title "Ocean ABC" --sub "A, B, C at the sea with The Big Four!" --colors "#e3fafc,#0b7285" --thumb-at 18
rm -f $O/full.mp4 $O/src.mp4 $O/audio.wav $O/*.bg.png
