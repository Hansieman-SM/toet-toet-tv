#!/bin/bash
# Episode (EN): Toet's Helper Friends – Cleo the Crane (ep/en21_crane.js). Snowy December day: Little Truck Toet brings lights, baubles
# and a star for the big Christmas tree by the road, but the tree is too tall. Cleo the Crane (new character: yellow ELECTRIC mobile
# crane, lightning badge, telescopic boom, red hook block, outrigger feet) helps – learning moment UP and DOWN: every round the hook goes
# "Down, down, down!" into Toet's cargo box and "Up, up, up!" to the tree; 3-dot pause "Where does the star go?" – "UP! To the top!".
# The lights switch on at dusk, recap card DOWN / UP, "Thank you, Cleo!", bye-bye. New music crane_long: bouncy 6/8 in E-flat –
# steel-pan lead, pizzicato bass, woodblock + shaker, string pad, rising celesta runs.
set -e; S=2026-12-04-episode-cleo-the-crane; O=release/$S; mkdir -p $O
python3 ep/mix.py ep/en21_crane.js $O/audio.wav
SUBSCRIBE=1 OW=2560 OH=1440 node ep/en21_crane.js | ffmpeg -v error -y -f rawvideo -pix_fmt rgba -s 2560x1440 -r 30 -i - -i $O/audio.wav -c:v libx264 -preset slow -tune animation -crf 16 -pix_fmt yuv420p -c:a aac -b:a 192k -movflags +faststart -shortest $O/$S.mp4
THUMBBG=1 STILL=66 OW=1280 OH=720 node ep/en21_crane.js $O/bg.png
OW=1280 OH=720 node tools/thumb2.js $O/bg.png $O/$S-thumbnail.png "Cleo the Crane" "Up and down with Toet!"
ffmpeg -v error -y -i $O/$S-thumbnail.png -q:v 2 $O/$S-thumbnail.jpg
rm -f $O/audio.wav $O/bg.png
