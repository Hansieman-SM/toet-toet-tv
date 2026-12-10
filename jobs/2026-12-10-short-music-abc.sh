#!/bin/bash
# Short: Music ABC – D is for Drum … J is for Jingle bells: each letter with its instrument and its own sound
# (from ep/learn32_music_abc.js, 26.8–63.2 s, full 16:9 frame – contains text + speech bubbles, so no crop)
set -e; S=2026-12-10-short-music-abc; O=release/$S; mkdir -p $O
python3 ep/mix.py ep/learn32_music_abc.js $O/audio.wav
OW=2560 OH=1440 node ep/learn32_music_abc.js | ffmpeg -v error -y -f rawvideo -pix_fmt rgba -s 2560x1440 -r 30 -i - -i $O/audio.wav -c:v libx264 -preset slow -tune animation -crf 12 -pix_fmt yuv420p -c:a aac -b:a 192k -shortest $O/full.mp4
ffmpeg -v error -y -ss 26.8 -t 36.4 -i $O/full.mp4 -vf "fade=in:st=0:d=0.5,fade=out:st=35.4:d=1" -af "afade=in:st=0:d=0.5,afade=out:st=34.9:d=1.5" -c:v libx264 -preset slow -tune animation -crf 12 -pix_fmt yuv420p -c:a aac -b:a 192k $O/src.mp4
python3 tools/short.py $O/src.mp4 $O/$S.mp4 --title "Music ABC" --sub "Hear every instrument!" --colors "#f3f0ff,#6741d9" --thumb-at 13.5
rm -f $O/full.mp4 $O/src.mp4 $O/audio.wav $O/*.bg.png
