#!/bin/bash
# Learning series #26 (THEMES #24) – ABC (December, not seasonal-bound): Ocean ABC with The Big Four (ep/learn26_ocean_abc.js).
# The Big Four visit the seaside: soft morning sky, turquoise sea with rolling foam lines, a little striped lighthouse on a rock, a sailboat
# on the horizon, warm sand with shells. Per letter (5 s): alphabet strip, sea-glass letter tile with a wave band, round brass PORTHOLE with
# an own-design sea drawing (A Anchor, B Boat, C Crab … X marks the spot, Y Yacht, Z Zebrafish – all with faces + gentle motion), word card,
# "A is for Anchor!" (the friends take turns), and a little wave washes a tiny copy onto the sand (two rows along the waterline).
# Recap of 26 tiles, goodbye: a big wave carries the sea friends home, the friends wave and walk off before the subscribe pill.
# New music oceanabc_long: beach stroll in B-flat – soft FM tine lead, warm detuned pad, round bass, bongos, rain stick, wave washes, far gull.
set -e; S=2026-12-03-learn-ocean-abc; O=release/$S; mkdir -p $O
python3 ep/mix.py ep/learn26_ocean_abc.js $O/audio.wav
SUBSCRIBE=1 OW=2560 OH=1440 node ep/learn26_ocean_abc.js | ffmpeg -v error -y -f rawvideo -pix_fmt rgba -s 2560x1440 -r 30 -i - -i $O/audio.wav -c:v libx264 -preset slow -tune animation -crf 16 -pix_fmt yuv420p -c:a aac -b:a 192k -movflags +faststart -shortest $O/$S.mp4
THUMBBG=1 STILL=83.55 OW=1280 OH=720 node ep/learn26_ocean_abc.js $O/bg.png
OW=1280 OH=720 node tools/thumb2.js $O/bg.png $O/$S-thumbnail.png "Ocean ABC" "Learn the Alphabet with The Big Four"
ffmpeg -v error -y -i $O/$S-thumbnail.png -q:v 2 $O/$S-thumbnail.jpg
rm -f $O/audio.wav $O/bg.png
