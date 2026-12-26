#!/bin/bash
# Daily B&W sensory #53 (THEMES #53, 90 min): Camping Friends – ep/bwd_camping.js (tent with a peeking, waving bear cub, calm campfire
# without smoke + a turning marshmallow on a stick, swinging camping lantern with soft rays, bunny wiggling in a sleeping bag, beaver
# paddling a canoe, frog fishing from a rock with a bobbing float, backpack with a peeking squirrel, compass whose needle swings and
# settles, raccoon rocking in a hammock, jar of twinkling fireflies; outro bear cub + bunny asleep in the tent under the moon)
# + ep/bwd_camping_music.py (guitar/kalimba/celesta + soft night crickets, 4/4, G). Last 20 min dimmer.
set -e; S=2026-12-26-bw-camping-friends; O=release/$S; T=$(mktemp -d); mkdir -p $O
DIMLOOPS=5 tools/long.sh ep/bwd_camping.js "python3 ep/bwd_camping_music.py" $T/$S 90
cp $T/$S/$S.mp4 $O/
THUMBDY=84 STILL=114 OW=1280 OH=720 node ep/bwd_camping.js $T/bg.png
OW=1280 OH=720 node tools/thumb2.js $T/bg.png $O/$S-thumbnail.png "Camping Friends" "Black & White Baby Sensory · 90 min"
ffmpeg -v error -y -i $O/$S-thumbnail.png -q:v 2 $O/$S-thumbnail.jpg
ls -la $O
