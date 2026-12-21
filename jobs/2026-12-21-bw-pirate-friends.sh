#!/bin/bash
# Daily B&W sensory #47 (THEMES #48, 90 min): Pirate Friends – ep/bwd_pirates.js (friendly, no skulls: little pirate ship rocking on the
# waves with a star flag, parrot bobbing on its perch, treasure map that slowly unrolls, spyglass with a peeking eye, anchor with a smiling
# crab, island with a swaying palm and a sleepy sun, message in a bottle, teddy bear in a pirate hat, ship's wheel turning slowly, octopus
# waving from a wave; outro teddy + parrot asleep under the moon) + ep/bwd_pirates_music.py (piano/flute/cello, soft sea, 3/4, A). Last 20 min dimmer.
set -e; S=2026-12-21-bw-pirate-friends; O=release/$S; T=$(mktemp -d); mkdir -p $O
DIMLOOPS=5 tools/long.sh ep/bwd_pirates.js "python3 ep/bwd_pirates_music.py" $T/$S 90
cp $T/$S/$S.mp4 $O/
THUMBDY=78 STILL=42 OW=1280 OH=720 node ep/bwd_pirates.js $T/bg.png
OW=1280 OH=720 node tools/thumb2.js $T/bg.png $O/$S-thumbnail.png "Pirate Friends" "Black & White Baby Sensory · 90 min"
ffmpeg -v error -y -i $O/$S-thumbnail.png -q:v 2 $O/$S-thumbnail.jpg
ls -la $O
