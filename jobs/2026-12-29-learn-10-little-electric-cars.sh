#!/bin/bash
# Learning series #51 (THEMES #49) – Counting: 10 Little Electric Cars with Little Truck Toet (ep/learn51_cars.js). Bright winter
# Re-render 2026-12-29: last shot 2 s longer so Little Truck Toet has rolled away well before the subscribe pill.
# morning at a little charging car park by the village; ten little electric cars (own design: round bubble body, windscreen eyes,
# smile, each its own colour + winter touch – roof box, skis, bobble hat, flag, bow) drive in, roll back into their bay, the charging
# post plugs in and a big battery fills up green with a rising note. Tray of 10, numeral + word; at TEN all cars are full and blink
# their lights to a little beep tune; recap 1–10; evening, the cars wave their wipers, Toet rolls away.
# New music cars_long (lib/audio_cars.py): 4/4 in D – carillon-like bell lead, clavinet-like keys, bass-clarinet-like bass,
# woodblock + shaker; new sfx plugin / charge.
set -e; S=2026-12-29-learn-10-little-electric-cars; O=release/$S; T=$(mktemp -d); mkdir -p $O
python3 ep/mix.py ep/learn51_cars.js $T/audio.wav
SUBSCRIBE=1 OW=2560 OH=1440 node ep/learn51_cars.js | ffmpeg -v error -y -f rawvideo -pix_fmt rgba -s 2560x1440 -r 30 -i - -i $T/audio.wav -c:v libx264 -preset slow -tune animation -crf 16 -pix_fmt yuv420p -c:a aac -b:a 192k -movflags +faststart -shortest $O/$S.mp4
THUMBBG=1 STILL=90 OW=1280 OH=720 node ep/learn51_cars.js $T/bg.png
OW=1280 OH=720 node tools/thumb2.js $T/bg.png $O/$S-thumbnail.png "10 Little Electric Cars" "Count with Little Truck Toet"
ffmpeg -v error -y -i $O/$S-thumbnail.png -q:v 2 $O/$S-thumbnail.jpg
