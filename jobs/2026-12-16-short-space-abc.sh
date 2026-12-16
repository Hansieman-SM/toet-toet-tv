#!/bin/bash
# Short: Space ABC – R is for Rocket, S is for Star, T is for Telescope, U is for UFO, V is for Venus, W is for Wish,
# X marks the spot, Y is for Yawn, Z is for Zoom! (from ep/learn38_space_abc.js, 96.8–142.0 s, full 16:9 frame –
# contains text + bubbles, so no crop)
set -e; S=2026-12-16-short-space-abc; O=release/$S; mkdir -p $O
python3 ep/mix.py ep/learn38_space_abc.js $O/audio.wav
OW=2560 OH=1440 node ep/learn38_space_abc.js | ffmpeg -v error -y -f rawvideo -pix_fmt rgba -s 2560x1440 -r 30 -i - -i $O/audio.wav -c:v libx264 -preset slow -tune animation -crf 12 -pix_fmt yuv420p -c:a aac -b:a 192k -shortest $O/full.mp4
ffmpeg -v error -y -ss 96.8 -t 45.2 -i $O/full.mp4 -vf "fade=in:st=0:d=0.5,fade=out:st=44.2:d=1" -af "afade=in:st=0:d=0.5,afade=out:st=43.7:d=1.5" -c:v libx264 -preset slow -tune animation -crf 12 -pix_fmt yuv420p -c:a aac -b:a 192k $O/src.mp4
python3 tools/short.py $O/src.mp4 $O/$S.mp4 --title "Space ABC" --sub "From R all the way to Z!" --colors "#edf2ff,#364fc7" --thumb-at 3.2
rm -f $O/full.mp4 $O/src.mp4 $O/audio.wav $O/*.bg.png
