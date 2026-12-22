#!/bin/bash
# Daily B&W sensory #48 (THEMES #49, 90 min): Friendly Robots – ep/bwd_robots.js (waving robot with a blinking antenna light, robot puppy
# with a spring tail, wind-up toy robot marching with a turning key, robot arm stacking three blocks, gear flower, magnet pulling a
# paperclip, robot bird hopping on a spring, robot vacuum with a kitten riding on top, dancing nut + bolt, robot asleep on its charging
# pad; outro robot + puppy asleep under the moon) + ep/bwd_robots_music.py (musicbox/vibes/flute, no ambient, 4/4, E). Last 20 min dimmer.
set -e; S=2026-12-22-bw-friendly-robots; O=release/$S; T=$(mktemp -d); mkdir -p $O
DIMLOOPS=5 tools/long.sh ep/bwd_robots.js "python3 ep/bwd_robots_music.py" $T/$S 90
cp $T/$S/$S.mp4 $O/
THUMBDY=112 STILL=115.6 OW=1280 OH=720 node ep/bwd_robots.js $T/bg.png
OW=1280 OH=720 node tools/thumb2.js $T/bg.png $O/$S-thumbnail.png "Friendly Robots" "Black & White Baby Sensory · 90 min"
ffmpeg -v error -y -i $O/$S-thumbnail.png -q:v 2 $O/$S-thumbnail.jpg
ls -la $O
