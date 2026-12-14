#!/bin/bash
# Daily B&W sensory #40 (90 min): Under the Bed Toys – ep/bwd_bedtoys.js (white toys with gentle faces on black, found under the bed:
# striped sock puppet opening its mouth, three stacking blocks with a wobbling top block, spinning top with turning stripes,
# two puzzle pieces that click together, jack-in-the-box with a turning crank and a smiling friend in a pointed cap on a spring,
# wooden pull-along dog on wheels, ring-stacking tower with bobbing rings, yo-yo rolling down and up from the blanket fringe,
# toy race car with a turning wind-up key, friendly wind-up robot waving; scalloped blanket edge at the top, floor boards, marbles;
# outro sock puppet + pull-along dog asleep under a crescent moon) + ep/bwd_bedtoys_music.py (music box/vibes/piano, no ambient,
# 3/4, A-flat). Last 20 min dimmer.
set -e; S=2026-12-14-bw-under-the-bed-toys; O=release/$S; mkdir -p $O
DIMLOOPS=5 tools/long.sh ep/bwd_bedtoys.js "python3 ep/bwd_bedtoys_music.py" $O 90
rm -f $O/intro.mp4 $O/loop.mp4 $O/outro.mp4 $O/dimin.mp4 $O/dim.mp4 $O/list.txt $O/music.wav $O/music.log
THUMBDY=72 STILL=42 OW=1280 OH=720 node ep/bwd_bedtoys.js $O/bg.png
OW=1280 OH=720 node tools/thumb2.js $O/bg.png $O/$S-thumbnail.png "Under the Bed Toys" "Black & White Baby Sensory · 90 min"
ffmpeg -v error -y -i $O/$S-thumbnail.png -q:v 2 $O/$S-thumbnail.jpg
rm -f $O/bg.png
ls -la $O
