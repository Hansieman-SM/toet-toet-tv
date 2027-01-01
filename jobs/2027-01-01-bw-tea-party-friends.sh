#!/bin/bash
# Daily B&W sensory #59 (THEMES #58, 90 min): Tea Party Friends – ep/bwd_tea.js (round teapot pouring a curly stream into a cup,
# teacup with a heart-shaped steam curl, three-tier cake stand with a wobbling cherry, sugar bowl with peeking sugar-cube bunnies,
# teddy in a bow tie lifting a tiny cup, spoon stirring a turning spiral, tea bag dipping with ripples, stripy jam jar with a bee
# on the lid, bunny in a party hat nibbling a cookie, kettle puffing little round clouds; bunting of little cups along the top;
# outro: the teapot + teddy asleep under the moon) + ep/bwd_tea_music.py (celesta/flute/harp + soft crickets, 4/4, D). Last 20 min dimmer.
set -e; S=2027-01-01-bw-tea-party-friends; O=release/$S; T=$(mktemp -d); mkdir -p $O
DIMLOOPS=5 tools/long.sh ep/bwd_tea.js "python3 ep/bwd_tea_music.py" $T/$S 90
cp $T/$S/$S.mp4 $O/
THUMBDY=74 STILL=114 OW=1280 OH=720 node ep/bwd_tea.js $T/bg.png
OW=1280 OH=720 node tools/thumb2.js $T/bg.png $O/$S-thumbnail.png "Tea Party Friends" "Black & White Baby Sensory · 90 min"
ffmpeg -v error -y -i $O/$S-thumbnail.png -q:v 2 $O/$S-thumbnail.jpg
ls -la $O
