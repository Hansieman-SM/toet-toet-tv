#!/bin/bash
# Learning series #49 (THEMES #47) – Can You Find It? (animal patterns): Whose Pattern Is It? with The Big Four (ep/learn49_patterns.js).
# Crisp winter day on the savanna; Ella's big magnifying glass shows a close-up of one pattern, three animal cards pop up on the grass,
# "Who has STRIPES?" + 3-dot pause, spotlight on the right animal, a little pattern swatch hops next to it, "The zebra has stripes!".
# Rounds: stripes – zebra, spots – ladybird, patches – giraffe, scales – fish, zigzags – snake, circles – peacock. Recap of six cards.
# New music coats_long (lib/audio_coats.py): 4/4 in F – kaval-like flute, valiha-like bamboo zither, caxixi-like rattle; new sfx magnify.
set -e; S=2026-12-27-learn-whose-pattern; O=release/$S; T=$(mktemp -d); mkdir -p $O
python3 ep/mix.py ep/learn49_patterns.js $T/audio.wav
SUBSCRIBE=1 OW=2560 OH=1440 node ep/learn49_patterns.js | ffmpeg -v error -y -f rawvideo -pix_fmt rgba -s 2560x1440 -r 30 -i - -i $T/audio.wav -c:v libx264 -preset slow -tune animation -crf 16 -pix_fmt yuv420p -c:a aac -b:a 192k -movflags +faststart -shortest $O/$S.mp4
THUMBBG=1 STILL=21 OW=1280 OH=720 node ep/learn49_patterns.js $T/bg.png
OW=1280 OH=720 node tools/thumb2.js $T/bg.png $O/$S-thumbnail.png "Whose Pattern Is It?" "Can You Find It?"
ffmpeg -v error -y -i $O/$S-thumbnail.png -q:v 2 $O/$S-thumbnail.jpg
