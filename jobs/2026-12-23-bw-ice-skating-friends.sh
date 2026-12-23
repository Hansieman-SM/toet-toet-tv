#!/bin/bash
# Daily B&W sensory #50 (THEMES #50, 90 min): Ice Skating Friends – ep/bwd_skating.js (bear in a striped scarf gliding on one skate,
# swan in a tutu turning slowly, laced skates swishing with a star trail, bunny on a sled, snow globe with swirling flakes, cocoa mug
# with marshmallows + steam, bobble hat with a bouncing pompom, two mice skating hand in hand, fox drawing a figure-eight, lamp post
# with a sleepy robin and flakes in the light; outro bear + bunny asleep on a snowy bench under the moon)
# + ep/bwd_skating_music.py (vibes/guitar/celesta, wind ambient, 3/4, A). Last 20 min dimmer.
set -e; S=2026-12-23-bw-ice-skating-friends; O=release/$S; T=$(mktemp -d); mkdir -p $O
DIMLOOPS=5 tools/long.sh ep/bwd_skating.js "python3 ep/bwd_skating_music.py" $T/$S 90
cp $T/$S/$S.mp4 $O/
THUMBDY=112 STILL=114 OW=1280 OH=720 node ep/bwd_skating.js $T/bg.png
OW=1280 OH=720 node tools/thumb2.js $T/bg.png $O/$S-thumbnail.png "Ice Skating Friends" "Black & White Baby Sensory · 90 min"
ffmpeg -v error -y -i $O/$S-thumbnail.png -q:v 2 $O/$S-thumbnail.jpg
ls -la $O
