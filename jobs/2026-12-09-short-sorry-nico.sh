#!/bin/bash
# Short: Sorry, Nico! – Boris slides on the ice and bumps Nico's snowman over, "How does Nico feel?" – sad, "What can Boris say?" –
# "I'm sorry, Nico." – "That's okay, Boris." (from ep/en24_sorry.js, 30.4–72.6 s, full 16:9 frame – contains text + bubbles, so no crop)
set -e; S=2026-12-09-short-sorry-nico; O=release/$S; mkdir -p $O
python3 ep/mix.py ep/en24_sorry.js $O/audio.wav
OW=2560 OH=1440 node ep/en24_sorry.js | ffmpeg -v error -y -f rawvideo -pix_fmt rgba -s 2560x1440 -r 30 -i - -i $O/audio.wav -c:v libx264 -preset slow -tune animation -crf 12 -pix_fmt yuv420p -c:a aac -b:a 192k -shortest $O/full.mp4
ffmpeg -v error -y -ss 30.4 -t 42.2 -i $O/full.mp4 -vf "fade=in:st=0:d=0.5,fade=out:st=41.2:d=1" -af "afade=in:st=0:d=0.5,afade=out:st=40.7:d=1.5" -c:v libx264 -preset slow -tune animation -crf 12 -pix_fmt yuv420p -c:a aac -b:a 192k $O/src.mp4
python3 tools/short.py $O/src.mp4 $O/$S.mp4 --title "Sorry, Nico!" --sub "Saying sorry with friends" --colors "#eaf4ff,#2f6fb5" --thumb-at 33.1
rm -f $O/full.mp4 $O/src.mp4 $O/audio.wav $O/*.bg.png
