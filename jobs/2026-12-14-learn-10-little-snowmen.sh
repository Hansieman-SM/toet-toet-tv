#!/bin/bash
# Learning series #36 (THEMES #34) – Counting (December): 10 Little Snowmen with The Big Four (ep/learn36_snowmen.js).
# Calm winter afternoon on the snowy savanna; one by one a snowball rolls out of a big snow pile and grows on its way to its place,
# a smaller ball pops on top and – poof – hat, scarf, carrot nose and coal face appear (red bobble hat, top hat, pink earmuffs,
# stripy beanie, little bucket, robin on its head, snowflake headband, flap cap, big pink bow, rainbow hat + scarf).
# Tray of 10, numeral + number word, rising chime per snowman; TEN – they wave their stick arms; recap 1–10; bye-bye.
# New music snowmen_long: gentle 4/4 'snow stroll' in E-flat – guitar-harmonics lead (new), vibraphone off-beats, upright bass,
# soft felt 'snowball' kick (new), sleigh-bell shimmer.
set -e; S=2026-12-14-learn-10-little-snowmen; O=release/$S; mkdir -p $O
python3 ep/mix.py ep/learn36_snowmen.js $O/audio.wav
SUBSCRIBE=1 OW=2560 OH=1440 node ep/learn36_snowmen.js | ffmpeg -v error -y -f rawvideo -pix_fmt rgba -s 2560x1440 -r 30 -i - -i $O/audio.wav -c:v libx264 -preset slow -tune animation -crf 16 -pix_fmt yuv420p -c:a aac -b:a 192k -movflags +faststart -shortest $O/$S.mp4
THUMBBG=1 STILL=60 OW=1280 OH=720 node ep/learn36_snowmen.js $O/bg.png
OW=1280 OH=720 node tools/thumb2.js $O/bg.png $O/$S-thumbnail.png "10 Little Snowmen" "Count to 10 with The Big Four"
ffmpeg -v error -y -i $O/$S-thumbnail.png -q:v 2 $O/$S-thumbnail.jpg
rm -f $O/audio.wav $O/bg.png
