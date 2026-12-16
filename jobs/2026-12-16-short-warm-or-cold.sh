#!/bin/bash
# Short: Warm or Cold? – "Is the cocoa warm or cold?" (3-dot pause) "Warm!", then Ella gives shivering Bibi her scarf, Leo the cocoa
# (sip, sip), the sun comes out – "I'm warm now!", "Being kind keeps us warm!", recap WARM / COLD
# (from ep/en28_warmcold.js, 74.0–122.0 s, full 16:9 frame – contains text + bubbles, so no crop)
set -e; S=2026-12-16-short-warm-or-cold; O=release/$S; mkdir -p $O
python3 ep/mix.py ep/en28_warmcold.js $O/audio.wav
OW=2560 OH=1440 node ep/en28_warmcold.js | ffmpeg -v error -y -f rawvideo -pix_fmt rgba -s 2560x1440 -r 30 -i - -i $O/audio.wav -c:v libx264 -preset slow -tune animation -crf 12 -pix_fmt yuv420p -c:a aac -b:a 192k -shortest $O/full.mp4
ffmpeg -v error -y -ss 74.0 -t 48.0 -i $O/full.mp4 -vf "fade=in:st=0:d=0.5,fade=out:st=47.0:d=1" -af "afade=in:st=0:d=0.5,afade=out:st=46.5:d=1.5" -c:v libx264 -preset slow -tune animation -crf 12 -pix_fmt yuv420p -c:a aac -b:a 192k $O/src.mp4
python3 tools/short.py $O/src.mp4 $O/$S.mp4 --title "Warm or Cold?" --sub "A cosy story with The Big Four" --colors "#fff0e6,#d9480f" --thumb-at 36.0
rm -f $O/full.mp4 $O/src.mp4 $O/audio.wav $O/*.bg.png
