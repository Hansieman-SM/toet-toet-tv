#!/bin/bash
# Daily B&W sensory #35 (90 min): Sleepy Bedroom – ep/bwd_bedroom.js (white bedtime figures with happy/sleepy faces on black: round
# night-light glowing with soft pulsing rays, puffy pillow with corner tassels puffing gently, pair of slippers with pompoms wiggling
# and hopping in turn, alarm clock fast asleep with tiny z's (no ringing), bedtime picture book whose page turns over and back,
# rocking chair with a smiling cushion rocking on its runners, toy box whose two lid flaps lift so a teddy peeks out, hanging cot
# mobile with stars and moons turning around a smiling cloud, window with twinkling stars and a sleepy moon while the curtains sway,
# bunny in a striped nightcap who yawns now and then; twinkling stars + sparkles, drifting dream dots, floor line with a round rug;
# outro: pillow and bunny asleep under a crescent moon) + ep/bwd_bedroom_music.py (celesta/harp/cello + very soft night crickets,
# slow 4/4, F). Last 20 min dimmer.
set -e; S=2026-12-09-bw-sleepy-bedroom; O=release/$S; mkdir -p $O
DIMLOOPS=5 tools/long.sh ep/bwd_bedroom.js "python3 ep/bwd_bedroom_music.py" $O 90
rm -f $O/intro.mp4 $O/loop.mp4 $O/outro.mp4 $O/dimin.mp4 $O/dim.mp4 $O/list.txt $O/music.wav $O/music.log
THUMBDY=80 STILL=114 OW=1280 OH=720 node ep/bwd_bedroom.js $O/bg.png
OW=1280 OH=720 node tools/thumb2.js $O/bg.png $O/$S-thumbnail.png "Sleepy Bedroom" "Black & White Baby Sensory · 90 min"
ffmpeg -v error -y -i $O/$S-thumbnail.png -q:v 2 $O/$S-thumbnail.jpg
rm -f $O/bg.png
ls -la $O
