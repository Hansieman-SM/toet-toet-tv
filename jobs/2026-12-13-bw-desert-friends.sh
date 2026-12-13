#!/bin/bash
# Daily B&W sensory #39 (90 min): Desert Friends – ep/bwd_desert.js (white desert friends with gentle faces on black: mother camel + baby,
# cactus with a smiling face and an opening top flower, fennec fox with twitching ears, hopping jerboa, gecko on a rock flicking its tongue,
# oasis palm over a pond with ripples, trotting armadillo, sleepy sun setting between dunes, sand kitten peeking over a dune ridge,
# quail mum with three chicks; outro fennec + baby camel asleep under a crescent moon) + ep/bwd_desert_music.py (kalimba/guitar/flute
# + soft wind, 4/4, G). Last 20 min dimmer.
set -e; S=2026-12-13-bw-desert-friends; O=release/$S; mkdir -p $O
DIMLOOPS=5 tools/long.sh ep/bwd_desert.js "python3 ep/bwd_desert_music.py" $O 90
rm -f $O/intro.mp4 $O/loop.mp4 $O/outro.mp4 $O/dimin.mp4 $O/dim.mp4 $O/list.txt $O/music.wav $O/music.log
THUMBDY=95 STILL=114 OW=1280 OH=720 node ep/bwd_desert.js $O/bg.png
OW=1280 OH=720 node tools/thumb2.js $O/bg.png $O/$S-thumbnail.png "Desert Friends" "Black & White Baby Sensory · 90 min"
ffmpeg -v error -y -i $O/$S-thumbnail.png -q:v 2 $O/$S-thumbnail.jpg
rm -f $O/bg.png
ls -la $O
