#!/bin/bash
# Daily B&W sensory #31 (90 min): Toy Train Ride – ep/bwd_train.js (white wooden-toy railway figures with happy faces on black: toy steam
# engine puffing smoke rings with turning wheels, open carriage with a waving bunny, carriage with a giraffe swaying its long neck, tunnel
# in a hill with a tiny train peeking out and back, railway signal with a moving arm and switching lamp, little station with a turning
# clock hand and swinging bell, arched bridge with a mini train crossing, wooden track loop with a mini train going round, conductor bear
# blowing a whistle with sound arcs, water tower dripping into a bucket; stars, hill line and a gliding wooden track along the bottom;
# outro: the little engine asleep in its shed under a crescent moon) + ep/bwd_train_music.py (guitar/music box/cello, 4/4, A).
# Last 20 min slowly dimmer.
set -e; S=2026-12-04-bw-toy-train-ride; O=release/$S; mkdir -p $O
DIMLOOPS=5 tools/long.sh ep/bwd_train.js "python3 ep/bwd_train_music.py" $O 90
rm -f $O/intro.mp4 $O/loop.mp4 $O/outro.mp4 $O/dimin.mp4 $O/dim.mp4 $O/list.txt $O/music.wav $O/music.log
THUMBDY=92 STILL=114 OW=1280 OH=720 node ep/bwd_train.js $O/bg.png
OW=1280 OH=720 node tools/thumb2.js $O/bg.png $O/$S-thumbnail.png "Toy Train Ride" "Black & White Baby Sensory · 90 min"
ffmpeg -v error -y -i $O/$S-thumbnail.png -q:v 2 $O/$S-thumbnail.jpg
rm -f $O/bg.png
ls -la $O
