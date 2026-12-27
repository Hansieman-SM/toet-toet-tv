#!/bin/bash
# Daily B&W sensory #54 (THEMES #54, 90 min): Treehouse Friends – ep/bwd_treehouse.js (little treehouse whose shutters open so a bear
# cub can peek out and wave, squirrel on a rope swing, bucket on a turning pulley with a smiling acorn going up and down, mouse
# climbing a rope ladder, birdhouse with a singing chick, tin-can telephone (bunny talks, hedgehog listens, waves along the string),
# woodpecker tapping a trunk, kitten on a curvy slide, round door between tree roots with a waving hedgehog, fox asleep in a slowly
# turning tyre swing; outro bear cub + squirrel asleep in the treehouse window under the moon)
# + ep/bwd_treehouse_music.py (vibes/flute/guitar + soft forest birds, 3/4, E). Last 20 min dimmer.
set -e; S=2026-12-27-bw-treehouse-friends; O=release/$S; T=$(mktemp -d); mkdir -p $O
DIMLOOPS=5 tools/long.sh ep/bwd_treehouse.js "python3 ep/bwd_treehouse_music.py" $T/$S 90
cp $T/$S/$S.mp4 $O/
THUMBDY=96 STILL=114 OW=1280 OH=720 node ep/bwd_treehouse.js $T/bg.png
OW=1280 OH=720 node tools/thumb2.js $T/bg.png $O/$S-thumbnail.png "Treehouse Friends" "Black & White Baby Sensory · 90 min"
ffmpeg -v error -y -i $O/$S-thumbnail.png -q:v 2 $O/$S-thumbnail.jpg
ls -la $O
