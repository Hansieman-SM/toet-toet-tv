#!/bin/bash
# Daily B&W sensory #32 (90 min): Woodland Winter – ep/bwd_woodland.js (white winter-woodland figures with happy faces on black: badger
# peeking out of its snowy burrow, dormouse asleep in a round grass nest, pine-cone family with snow caps, bird feeder with a pecking
# chickadee, mouse in a scarf skating loops on a frozen pond, tree-stump house with a switching window and a smoking chimney, snowshoe hare
# leaping, branch with smiling dripping icicles, bat asleep upside down in a hollow tree, mole popping out of a snowy molehill; stars,
# falling snowflakes, snowy hill lines with little pines; outro: badger and dormouse asleep in the burrow under a crescent moon)
# + ep/bwd_woodland_music.py (flute/harp/cello + soft winter wind, 3/4, B-flat). Last 20 min slowly dimmer.
set -e; S=2026-12-05-bw-woodland-winter; O=release/$S; mkdir -p $O
DIMLOOPS=5 tools/long.sh ep/bwd_woodland.js "python3 ep/bwd_woodland_music.py" $O 90
rm -f $O/intro.mp4 $O/loop.mp4 $O/outro.mp4 $O/dimin.mp4 $O/dim.mp4 $O/list.txt $O/music.wav $O/music.log
THUMBDY=92 STILL=66 OW=1280 OH=720 node ep/bwd_woodland.js $O/bg.png
OW=1280 OH=720 node tools/thumb2.js $O/bg.png $O/$S-thumbnail.png "Woodland Winter" "Black & White Baby Sensory · 90 min"
ffmpeg -v error -y -i $O/$S-thumbnail.png -q:v 2 $O/$S-thumbnail.jpg
rm -f $O/bg.png
ls -la $O
