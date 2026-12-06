#!/bin/bash
# Daily B&W sensory #33 (90 min): Kitchen Friends – ep/bwd_kitchen.js (white kitchen figures with happy faces on black: round teapot
# with a dotted band and steam curls, mixing bowl with a swirling whisk, toaster popping up two smiling slices of toast, egg in an egg cup
# with a striped knitted cosy, rolling pin rolling over dough with star cut-outs, salt + pepper shakers hopping in turn, jam jar with a
# checked cloth lid and a strawberry label, cupcake with swirly frosting and a bobbing cherry, oven mitt with hearts waving hello,
# saucepan whose lid lifts with puffs of steam; sparkles, drifting hearts, countertop with a row of tiles; outro: teapot and cupcake
# asleep under a crescent moon) + ep/bwd_kitchen_music.py (piano/guitar/music box + soft crackling stove, 4/4, A). Last 20 min dimmer.
set -e; S=2026-12-06-bw-kitchen-friends; O=release/$S; mkdir -p $O
DIMLOOPS=5 tools/long.sh ep/bwd_kitchen.js "python3 ep/bwd_kitchen_music.py" $O 90
rm -f $O/intro.mp4 $O/loop.mp4 $O/outro.mp4 $O/dimin.mp4 $O/dim.mp4 $O/list.txt $O/music.wav $O/music.log
THUMBDY=92 STILL=42 OW=1280 OH=720 node ep/bwd_kitchen.js $O/bg.png
OW=1280 OH=720 node tools/thumb2.js $O/bg.png $O/$S-thumbnail.png "Kitchen Friends" "Black & White Baby Sensory · 90 min"
ffmpeg -v error -y -i $O/$S-thumbnail.png -q:v 2 $O/$S-thumbnail.jpg
rm -f $O/bg.png
ls -la $O
