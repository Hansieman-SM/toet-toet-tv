#!/bin/bash
# Daily B&W sensory #26 (90 min): River and Pond – ep/bwd_river.js (white figures with happy faces on black: mama duck with three ducklings,
# otter floating on its back with a pebble, beaver nibbling a stick (flat tail taps), pond frog on a lily pad puffing its throat with
# ripple rings, a little fish jumping in an arc with splash drops, heron on one leg dipping its beak, turtle on a floating log poking its
# head out, water lily opening and closing, reed bird singing on swaying cattails, bunny rowing a little boat; water lines, reeds, stars;
# outro: two otters asleep holding paws under a crescent moon) + ep/bwd_river_music.py (kalimba/guitar/harp + soft forest birds, 3/4, B).
# Last 20 min slowly dimmer.
set -e; S=2026-11-29-bw-river-and-pond; O=release/$S; mkdir -p $O
DIMLOOPS=5 tools/long.sh ep/bwd_river.js "python3 ep/bwd_river_music.py" $O 90
rm -f $O/intro.mp4 $O/loop.mp4 $O/outro.mp4 $O/dimin.mp4 $O/dim.mp4 $O/list.txt $O/music.wav $O/music.log
THUMBDY=96 STILL=114 OW=1280 OH=720 node ep/bwd_river.js $O/bg.png
OW=1280 OH=720 node tools/thumb2.js $O/bg.png $O/$S-thumbnail.png "River and Pond" "Black & White Baby Sensory · 90 min"
ffmpeg -v error -y -i $O/$S-thumbnail.png -q:v 2 $O/$S-thumbnail.jpg
rm -f $O/bg.png
ls -la $O
