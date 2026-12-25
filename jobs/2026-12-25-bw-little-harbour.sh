#!/bin/bash
# Daily B&W sensory #52 (THEMES #52, 90 min): Little Harbour – ep/bwd_harbour.js (lighthouse with a sweeping beam, electric tugboat
# towing a tiny boat, frog rowing a boat, seal on a buoy with a bouncing ball, puffin with a fish, little ferry with peeking
# passengers, harbour cat asleep on a coil of rope, swinging life ring, submarine with a peeking periscope, sea otter floating with
# a shell; outro tugboat + otter asleep under the moon) + ep/bwd_harbour_music.py (guitar/celesta/cello + soft sea, 3/4, D).
# Last 20 min dimmer.
set -e; S=2026-12-25-bw-little-harbour; O=release/$S; T=$(mktemp -d); mkdir -p $O
DIMLOOPS=5 tools/long.sh ep/bwd_harbour.js "python3 ep/bwd_harbour_music.py" $T/$S 90
cp $T/$S/$S.mp4 $O/
THUMBDY=84 STILL=30 OW=1280 OH=720 node ep/bwd_harbour.js $T/bg.png
OW=1280 OH=720 node tools/thumb2.js $T/bg.png $O/$S-thumbnail.png "Little Harbour" "Black & White Baby Sensory · 90 min"
ffmpeg -v error -y -i $O/$S-thumbnail.png -q:v 2 $O/$S-thumbnail.jpg
ls -la $O
