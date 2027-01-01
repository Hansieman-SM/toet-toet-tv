#!/bin/bash
# Short: Suzy the Street Sweeper – "Hi! I'm Suzy!", she sweeps the New Year confetti off the road (Swish, swish!), the hopper
# window fills up, "Is the road messy or clean?" … "Clean!" (from ep/en37_sweeper.js, 30.0 s + 54.5 s, full 16:9 frame – text + bubbles, no crop)
set -e; S=2027-01-01-short-suzy-the-street-sweeper; O=release/$S; T=$(mktemp -d); mkdir -p $O
python3 ep/mix.py ep/en37_sweeper.js $T/audio.wav
OW=2560 OH=1440 node ep/en37_sweeper.js | ffmpeg -v error -y -f rawvideo -pix_fmt rgba -s 2560x1440 -r 30 -i - -i $T/audio.wav -c:v libx264 -preset slow -tune animation -crf 12 -pix_fmt yuv420p -c:a aac -b:a 192k -shortest $T/full.mp4
ffmpeg -v error -y -ss 30.0 -t 54.5 -i $T/full.mp4 -vf "fade=in:st=0:d=0.5,fade=out:st=53.5:d=1" -af "afade=in:st=0:d=0.5,afade=out:st=53.0:d=1.5" -c:v libx264 -preset slow -tune animation -crf 12 -pix_fmt yuv420p -c:a aac -b:a 192k $T/src.mp4
python3 tools/short.py $T/src.mp4 $T/$S.mp4 --title "Suzy the Street Sweeper" --sub "Messy or clean?" --colors "#e6fcf5,#0ca678" --thumb-at 50.5
cp $T/$S.mp4 $T/$S-thumbnail.jpg $O/
