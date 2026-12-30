#!/bin/bash
# Daily B&W sensory #57 (THEMES #56, 90 min): Art Studio Friends – ep/bwd_art.js (easel painting a smiling sun ray by ray, palette with
# a mouse peeking through the thumb hole, paint roller rolling a zig-zag stripe, crayon family, three paint jars with a slow drop and
# ripples, clay snail with a coil shell, paper garland of hand-in-hand bunnies, bear cub with a paint paw leaving paw prints, pencil
# drawing a curly flower, smiling striped rainbow between two sleepy clouds; outro: easel + palette asleep under the moon)
# + ep/bwd_art_music.py (kalimba/vibes/piano + soft rain, 4/4, G). Last 20 min dimmer.
set -e; S=2026-12-30-bw-art-studio-friends; O=release/$S; T=$(mktemp -d); mkdir -p $O
DIMLOOPS=5 tools/long.sh ep/bwd_art.js "python3 ep/bwd_art_music.py" $T/$S 90
cp $T/$S/$S.mp4 $O/
THUMBDY=50 STILL=90 OW=1280 OH=720 node ep/bwd_art.js $T/bg.png
OW=1280 OH=720 node tools/thumb2.js $T/bg.png $O/$S-thumbnail.png "Art Studio Friends" "Black & White Baby Sensory · 90 min"
ffmpeg -v error -y -i $O/$S-thumbnail.png -q:v 2 $O/$S-thumbnail.jpg
ls -la $O
