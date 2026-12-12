#!/bin/bash
# Episode (EN): The Big Four – Heavy or Light? (ep/en26_seesaw.js). Sunny winter morning on the snowy savanna: the friends find a
# wooden seesaw; Mouse joins. Leo stays DOWN, Mouse stays UP ("Leo is HEAVY. Mouse is LIGHT."), pause question "Who is heavy?";
# Nico + Boris ride up and down; Ella's turn – BUMP, Leo stuck up high, "Who is heavy now?" – "Ella!"; friends hop on Leo's side
# 1 Leo, 2 Nico, 3 Boris, 4 Mouse – balanced!; all ride together; recap HEAVY goes DOWN / LIGHT goes UP; bye-bye.
# New music seesaw_long: 4/4 in B-flat – melodica lead, seesawing bounce bass, celesta, brushes; new sfx creak / thud / seeup / seedown.
set -e; S=2026-12-12-episode-heavy-or-light; O=release/$S; mkdir -p $O
python3 ep/mix.py ep/en26_seesaw.js $O/audio.wav
SUBSCRIBE=1 OW=2560 OH=1440 node ep/en26_seesaw.js | ffmpeg -v error -y -f rawvideo -pix_fmt rgba -s 2560x1440 -r 30 -i - -i $O/audio.wav -c:v libx264 -preset slow -tune animation -crf 16 -pix_fmt yuv420p -c:a aac -b:a 192k -movflags +faststart -shortest $O/$S.mp4
THUMBBG=1 STILL=72 OW=1280 OH=720 node ep/en26_seesaw.js $O/bg.png
OW=1280 OH=720 node tools/thumb2.js $O/bg.png $O/$S-thumbnail.png "Heavy or Light?" "The Big Four"
ffmpeg -v error -y -i $O/$S-thumbnail.png -q:v 2 $O/$S-thumbnail.jpg
rm -f $O/audio.wav $O/bg.png
