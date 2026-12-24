#!/bin/bash
# Learning series #46 (THEMES #44) – Can You Find It? How Many? Christmas Morning with The Big Four (ep/learn46_howmany.js).
# Cosy Christmas morning on the snowy savanna, decorated fir with presents, a long low table with three plates; per round a number
# card (numeral + word + dots), three plates with different amounts, "Can you find THREE cookies?" + 3-dot pause, spotlight on the
# right plate, the things are counted 1, 2, 3 with badges + rising pops: 3 cookies, 2 carrots, 4 bells, 1 star, 5 baubles,
# 2 mittens; recap of six cards; "Well done!". Learning: matching numbers 1–5 to quantities.
# New music howmany_long (lib/audio_howmany.py): duduk-like lead, qanun-like zither arpeggios, bonang-like kettle gongs, soft bass, 4/4 C.
set -e; S=2026-12-24-learn-how-many; O=release/$S; T=$(mktemp -d); mkdir -p $O
python3 ep/mix.py ep/learn46_howmany.js $T/audio.wav
SUBSCRIBE=1 OW=2560 OH=1440 node ep/learn46_howmany.js | ffmpeg -v error -y -f rawvideo -pix_fmt rgba -s 2560x1440 -r 30 -i - -i $T/audio.wav -c:v libx264 -preset slow -tune animation -crf 16 -pix_fmt yuv420p -c:a aac -b:a 192k -movflags +faststart -shortest $O/$S.mp4
THUMBBG=1 STILL=20 OW=1280 OH=720 node ep/learn46_howmany.js $T/bg.png
OW=1280 OH=720 node tools/thumb2.js $T/bg.png $O/$S-thumbnail.png "How Many?" "Christmas Morning with The Big Four"
ffmpeg -v error -y -i $O/$S-thumbnail.png -q:v 2 $O/$S-thumbnail.jpg
