#!/bin/bash
# Daily B&W sensory #60 (THEMES #59, 90 min): Park Friends – ep/bwd_park.js (bunny on a swing, two birds on a seesaw, teddy on a slide,
# duck paddling on a pond with ripples, cat asleep on a park bench, bunch of smiling balloons, squirrel with an acorn on a stump,
# sandcastle rising out of a sandpit, lamp post with light rings + a gliding snail, pinwheel spinning in a flower pot; little round bushes
# in the bottom corners; outro: the bench cat + swing bunny asleep under the moon) + ep/bwd_park_music.py (music box/vibes/cello + soft breeze,
# 3/4, F). Last 20 min dimmer.
set -e; S=2027-01-02-bw-park-friends; O=release/$S; T=$(mktemp -d); mkdir -p $O
DIMLOOPS=5 tools/long.sh ep/bwd_park.js "python3 ep/bwd_park_music.py" $T/$S 90
cp $T/$S/$S.mp4 $O/
THUMBDY=60 STILL=54 OW=1280 OH=720 node ep/bwd_park.js $T/bg.png
OW=1280 OH=720 node tools/thumb2.js $T/bg.png $O/$S-thumbnail.png "Park Friends" "Black & White Baby Sensory · 90 min"
ffmpeg -v error -y -i $O/$S-thumbnail.png -q:v 2 $O/$S-thumbnail.jpg
ls -la $O
