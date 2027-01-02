#!/bin/bash
# Short: Open or Closed? – Leo knocks, Mouse opens the door (OPEN!), Boris puts the lid on the present (CLOSED!), it snows and
# Ella's umbrella pops open (OPEN!) (from ep/en38_openclosed.js 26.0 s + 48.0 s, full 16:9 frame – text + bubbles, no crop)
set -e; S=2027-01-02-short-open-or-closed; O=release/$S; T=$(mktemp -d); mkdir -p $O
python3 ep/mix.py ep/en38_openclosed.js $T/audio.wav
OW=2560 OH=1440 node ep/en38_openclosed.js | ffmpeg -v error -y -f rawvideo -pix_fmt rgba -s 2560x1440 -r 30 -i - -i $T/audio.wav -c:v libx264 -preset slow -tune animation -crf 12 -pix_fmt yuv420p -c:a aac -b:a 192k -shortest $T/full.mp4
ffmpeg -v error -y -ss 26.0 -t 48.0 -i $T/full.mp4 -vf "fade=in:st=0:d=0.5,fade=out:st=47.0:d=1" -af "afade=in:st=0:d=0.5,afade=out:st=46.5:d=1.5" -c:v libx264 -preset slow -tune animation -crf 12 -pix_fmt yuv420p -c:a aac -b:a 192k $T/src.mp4
python3 tools/short.py $T/src.mp4 $T/$S.mp4 --title "Open or Closed?" --sub "With The Big Four!" --colors "#ebfbee,#2f9e44" --thumb-at 42.5
cp $T/$S.mp4 $T/$S-thumbnail.jpg $O/
