#!/bin/bash
# Episode (EN): The Big Four – Who Goes First? (ep/en30_whofirst.js). One little red sled with one seat on a snowy hill: "Me first!" –
# bump! Mouse: "Let's make a line!" A board 1st – 5th; per turn "Who is first?" + 3-dot pause, the friend slides down and waits below;
# finally all five sleds in a row. Learning moments: ordinals first – fifth, waiting in line.
# New music whofirst_long (lib/audio_whofirst.py): steam calliope + jaw harp, 6/8 in G.
set -e; S=2026-12-19-episode-who-goes-first; O=release/$S; T=$(mktemp -d); mkdir -p $O
python3 ep/mix.py ep/en30_whofirst.js $T/audio.wav
SUBSCRIBE=1 OW=2560 OH=1440 node ep/en30_whofirst.js | ffmpeg -v error -y -f rawvideo -pix_fmt rgba -s 2560x1440 -r 30 -i - -i $T/audio.wav -c:v libx264 -preset slow -tune animation -crf 16 -pix_fmt yuv420p -c:a aac -b:a 192k -movflags +faststart -shortest $O/$S.mp4
THUMBBG=1 STILL=110.2 OW=1280 OH=720 node ep/en30_whofirst.js $T/bg.png
OW=1280 OH=720 node tools/thumb2.js $T/bg.png $O/$S-thumbnail.png "Who Goes First?" "First to fifth with The Big Four"
ffmpeg -v error -y -i $O/$S-thumbnail.png -q:v 2 $O/$S-thumbnail.jpg
