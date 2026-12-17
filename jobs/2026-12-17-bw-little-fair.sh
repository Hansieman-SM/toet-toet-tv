#!/bin/bash
# rev2 (QC): popcorn kernels popped too high and touched the top edge in the first render – lower pops, re-render.
# Daily B&W sensory #43 (THEMES #44, 90 min): Little Fair – ep/bwd_fair.js (friendly fairground things with gentle faces, white on
# black: carousel horse going up and down on its striped pole, little carousel with a turning striped canopy and waving flag, Ferris
# wheel with upright gondolas and twinkling rim lights, teacup ride spinning with a waving bunny, popcorn box with popping kernels,
# swirling cotton-candy cloud, ticket booth with a ticket sliding out, striped helter-skelter with a little bear sliding down, swing
# ride whose chairs swing out, spinning pinwheel; bunting flags, twinkling bulbs; outro sleepy Ferris wheel + carousel horse asleep
# under a crescent moon) + ep/bwd_fair_music.py (music box/kalimba/celesta, no ambient, 3/4, D). Last 20 min dimmer.
set -e; S=2026-12-17-bw-little-fair; O=release/$S; mkdir -p $O
DIMLOOPS=5 tools/long.sh ep/bwd_fair.js "python3 ep/bwd_fair_music.py" $O 90
rm -f $O/intro.mp4 $O/loop.mp4 $O/outro.mp4 $O/dimin.mp4 $O/dim.mp4 $O/list.txt $O/music.wav $O/music.log
THUMBDY=72 STILL=30 OW=1280 OH=720 node ep/bwd_fair.js $O/bg.png
OW=1280 OH=720 node tools/thumb2.js $O/bg.png $O/$S-thumbnail.png "Little Fair" "Black & White Baby Sensory · 90 min"
ffmpeg -v error -y -i $O/$S-thumbnail.png -q:v 2 $O/$S-thumbnail.jpg
rm -f $O/bg.png
ls -la $O
