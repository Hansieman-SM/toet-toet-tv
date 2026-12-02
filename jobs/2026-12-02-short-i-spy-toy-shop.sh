#!/bin/bash
# Short: I Spy in the Toy Shop – Can you find the TRAIN, the TEDDY BEAR, the ROCKET? (silhouette card, 3-dot pause, spotlight)
# with Little Truck Toet (from ep/learn25_ispy.js, 12.6–54.6 s, full 16:9 frame – contains text, so no crop)
set -e; S=2026-12-02-short-i-spy-toy-shop; O=release/$S; mkdir -p $O
python3 ep/mix.py ep/learn25_ispy.js $O/audio.wav
OW=2560 OH=1440 node ep/learn25_ispy.js | ffmpeg -v error -y -f rawvideo -pix_fmt rgba -s 2560x1440 -r 30 -i - -i $O/audio.wav -c:v libx264 -preset slow -tune animation -crf 12 -pix_fmt yuv420p -c:a aac -b:a 192k -shortest $O/full.mp4
ffmpeg -v error -y -ss 12.6 -t 42 -i $O/full.mp4 -vf "fade=in:st=0:d=0.5,fade=out:st=41:d=1" -af "afade=in:st=0:d=0.5,afade=out:st=40.5:d=1.5" -c:v libx264 -preset slow -tune animation -crf 12 -pix_fmt yuv420p -c:a aac -b:a 192k $O/src.mp4
python3 tools/short.py $O/src.mp4 $O/$S.mp4 --title "I Spy in the Toy Shop" --sub "Can you find it with Toet?" --colors "#fff0f6,#a61e4d" --thumb-at 18
rm -f $O/full.mp4 $O/src.mp4 $O/audio.wav $O/*.bg.png
