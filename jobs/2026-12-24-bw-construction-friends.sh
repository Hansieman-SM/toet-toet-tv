#!/bin/bash
# Daily B&W sensory #51 (THEMES #51, 90 min): Construction Friends – ep/bwd_construction.js (friendly ELECTRIC construction vehicles,
# no smoke: digger scooping up a smiling star and tipping it out, tower crane lifting a heart block, dump truck tipping a pebble pile,
# cement mixer with a turning striped drum, steamroller rolling back and forth leaving sparkles, bulldozer pushing a sleepy round pebble,
# wobbling traffic cone with a blinking light, teddy bear in a hard hat tapping a hammer, brick wall that builds itself row by row and
# back, forklift lifting a parcel with a bow; outro digger + teddy asleep under the moon)
# + ep/bwd_construction_music.py (piano/kalimba/cello, no ambient, 4/4, C). Last 20 min dimmer.
set -e; S=2026-12-24-bw-construction-friends; O=release/$S; T=$(mktemp -d); mkdir -p $O
DIMLOOPS=5 tools/long.sh ep/bwd_construction.js "python3 ep/bwd_construction_music.py" $T/$S 90
cp $T/$S/$S.mp4 $O/
THUMBDY=84 STILL=78 OW=1280 OH=720 node ep/bwd_construction.js $T/bg.png
OW=1280 OH=720 node tools/thumb2.js $T/bg.png $O/$S-thumbnail.png "Construction Friends" "Black & White Baby Sensory · 90 min"
ffmpeg -v error -y -i $O/$S-thumbnail.png -q:v 2 $O/$S-thumbnail.jpg
ls -la $O
