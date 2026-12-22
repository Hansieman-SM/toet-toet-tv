#!/bin/bash
# Learning series #42 (THEMES #42) – ABC: Baking ABC with The Big Four (ep/learn44_baking_abc.js). Cosy winter kitchen with a window
# onto the snowy savanna; per letter a cookie-shaped letter tile, a big round plate with an original baking thing (all with faces),
# word card; tiny copies land on a baking tray; recap A–Z.
# New music bakingabc_long (lib/audio_bakingabc.py): pipa-like tremolo lute, kantele-like zither, felt bass, spoon taps + whisk, E-flat 3/4.
set -e; S=2026-12-22-learn-baking-abc; O=release/$S; T=$(mktemp -d); mkdir -p $O
python3 ep/mix.py ep/learn44_baking_abc.js $T/audio.wav
SUBSCRIBE=1 OW=2560 OH=1440 node ep/learn44_baking_abc.js | ffmpeg -v error -y -f rawvideo -pix_fmt rgba -s 2560x1440 -r 30 -i - -i $T/audio.wav -c:v libx264 -preset slow -tune animation -crf 16 -pix_fmt yuv420p -c:a aac -b:a 192k -movflags +faststart -shortest $O/$S.mp4
THUMBBG=1 STILL=45.5 OW=1280 OH=720 node ep/learn44_baking_abc.js $T/bg.png
OW=1280 OH=720 node tools/thumb2.js $T/bg.png $O/$S-thumbnail.png "Baking ABC" "with The Big Four"
ffmpeg -v error -y -i $O/$S-thumbnail.png -q:v 2 $O/$S-thumbnail.jpg
