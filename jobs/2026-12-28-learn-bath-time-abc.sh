#!/bin/bash
# Learning series #50 (THEMES #48) – ABC #17: Bath Time ABC with The Big Four (ep/learn50_bath_abc.js).
# Bright tiled bathroom on a winter evening (porthole window with snow, towel rail, bottle shelf, bath-mat ledge at the front).
# Per letter: alphabet strip, a shiny SOAP-BUBBLE letter tile, a round PORTHOLE MIRROR with an original bath thing, a word card,
# "A is for Alligator!" (the friends take turns) + a soft bath sound; a tiny copy lands on the bath-mat ledge. Recap A–Z, goodbye.
# New music bathabc_long (lib/audio_bathabc.py): 6/8 in G – water-whistle lead, bass ukulele, nylon arpeggios, soft bongos;
# new sfx bubbles / drip / scrub.
set -e; S=2026-12-28-learn-bath-time-abc; O=release/$S; T=$(mktemp -d); mkdir -p $O
python3 ep/mix.py ep/learn50_bath_abc.js $T/audio.wav
SUBSCRIBE=1 OW=2560 OH=1440 node ep/learn50_bath_abc.js | ffmpeg -v error -y -f rawvideo -pix_fmt rgba -s 2560x1440 -r 30 -i - -i $T/audio.wav -c:v libx264 -preset slow -tune animation -crf 16 -pix_fmt yuv420p -c:a aac -b:a 192k -movflags +faststart -shortest $O/$S.mp4
THUMBBG=1 STILL=21 OW=1280 OH=720 node ep/learn50_bath_abc.js $T/bg.png
OW=1280 OH=720 node tools/thumb2.js $T/bg.png $O/$S-thumbnail.png "Bath Time ABC" "with The Big Four"
ffmpeg -v error -y -i $O/$S-thumbnail.png -q:v 2 $O/$S-thumbnail.jpg
