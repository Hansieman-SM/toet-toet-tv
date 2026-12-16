#!/bin/bash
# Learning series #38 (THEMES #36) – ABC (December, winter night): Space ABC with The Big Four (ep/learn38_space_abc.js).
# A clear winter night on the snowy savanna, the friends around a little brass telescope on a snowy hill. Per letter a silver porthole
# window with an original space picture: Astronaut, Blast-off!, Comet, Dish, Earth, Footprints, Galaxy, Helmet, Ice planet, Jupiter,
# Kite, Lander, Moon, Night, Orbit, Planet, Quick!, Rocket, Star, Telescope, UFO, Venus, Wish, X marks the spot, Yawn, Zoom!;
# tiny copies land on a snowy ledge and float up into the sky as stars at the end. Recap A–Z, "Well done!", bye-bye.
# New music spaceabc_long (lib/audio_spaceabc.py): theremin-like gliding sine lead, crystal-glass arpeggios, nebula pad, felt sub bass.
set -e; S=2026-12-16-learn-space-abc; O=release/$S; mkdir -p $O
python3 ep/mix.py ep/learn38_space_abc.js $O/audio.wav
SUBSCRIBE=1 OW=2560 OH=1440 node ep/learn38_space_abc.js | ffmpeg -v error -y -f rawvideo -pix_fmt rgba -s 2560x1440 -r 30 -i - -i $O/audio.wav -c:v libx264 -preset slow -tune animation -crf 16 -pix_fmt yuv420p -c:a aac -b:a 192k -movflags +faststart -shortest $O/$S.mp4
THUMBBG=1 STILL=99.5 OW=1280 OH=720 node ep/learn38_space_abc.js $O/bg.png
OW=1280 OH=720 node tools/thumb2.js $O/bg.png $O/$S-thumbnail.png "Space ABC" "Learn the Alphabet with The Big Four"
ffmpeg -v error -y -i $O/$S-thumbnail.png -q:v 2 $O/$S-thumbnail.jpg
rm -f $O/audio.wav $O/bg.png
