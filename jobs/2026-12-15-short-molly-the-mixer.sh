#!/bin/bash
# Short: Molly the Mixer – Kiki pokes the new stepping stone: still SOFT (paw print!), wait… wait…, knock, knock: now it is HARD,
# "Is the stone soft or hard?" – "Hard!", Kiki hops across 1-2-3 and says thank you
# (from ep/en27_mixer.js, 73.4–121.4 s, full 16:9 frame – contains text + bubbles, so no crop)
set -e; S=2026-12-15-short-molly-the-mixer; O=release/$S; mkdir -p $O
python3 ep/mix.py ep/en27_mixer.js $O/audio.wav
OW=2560 OH=1440 node ep/en27_mixer.js | ffmpeg -v error -y -f rawvideo -pix_fmt rgba -s 2560x1440 -r 30 -i - -i $O/audio.wav -c:v libx264 -preset slow -tune animation -crf 12 -pix_fmt yuv420p -c:a aac -b:a 192k -shortest $O/full.mp4
ffmpeg -v error -y -ss 73.4 -t 48.0 -i $O/full.mp4 -vf "fade=in:st=0:d=0.5,fade=out:st=47.0:d=1" -af "afade=in:st=0:d=0.5,afade=out:st=46.5:d=1.5" -c:v libx264 -preset slow -tune animation -crf 12 -pix_fmt yuv420p -c:a aac -b:a 192k $O/src.mp4
python3 tools/short.py $O/src.mp4 $O/$S.mp4 --title "Molly the Mixer" --sub "Soft or hard?" --colors "#f3e8ff,#7b2cbf" --thumb-at 5.0
rm -f $O/full.mp4 $O/src.mp4 $O/audio.wav $O/*.bg.png
