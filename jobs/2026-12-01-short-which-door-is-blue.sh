#!/bin/bash
# Short: Which Door Is Blue? – Polly's letters hop into Toet's box, then blue → blue door (puppy), red → red door (bunny),
# yellow → yellow door (kitten) with the 3-dot pauses (from ep/en19_postvan.js, 28.0–70.0 s, full 16:9 frame – contains text +
# speech bubbles, so no crop)
set -e; S=2026-12-01-short-which-door-is-blue; O=release/$S; mkdir -p $O
python3 ep/mix.py ep/en19_postvan.js $O/audio.wav
OW=2560 OH=1440 node ep/en19_postvan.js | ffmpeg -v error -y -f rawvideo -pix_fmt rgba -s 2560x1440 -r 30 -i - -i $O/audio.wav -c:v libx264 -preset slow -tune animation -crf 12 -pix_fmt yuv420p -c:a aac -b:a 192k -shortest $O/full.mp4
ffmpeg -v error -y -ss 28.0 -t 42 -i $O/full.mp4 -vf "fade=in:st=0:d=0.5,fade=out:st=41:d=1" -af "afade=in:st=0:d=0.5,afade=out:st=40.5:d=1.5" -c:v libx264 -preset slow -tune animation -crf 12 -pix_fmt yuv420p -c:a aac -b:a 192k $O/src.mp4
python3 tools/short.py $O/src.mp4 $O/$S.mp4 --title "Which Door Is Blue?" --sub "Match the colors with Toet!" --colors "#fff5f5,#c92a2a" --thumb-at 13.0
rm -f $O/full.mp4 $O/src.mp4 $O/audio.wav $O/*.bg.png
