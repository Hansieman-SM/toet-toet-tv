#!/bin/bash
# Daily B&W sensory #44 (THEMES #45, 90 min): Fairy Tale Friends – ep/bwd_fairytale.js (castle with flags + drawbridge, baby dragon
# puffing hearts, unicorn, crown on a cushion, star wand, knight bear, treasure chest, magic beanstalk, magic hat, fairy – all with
# gentle faces; outro castle + baby dragon asleep) + ep/bwd_fairytale_music.py (harp/flute/celesta + soft night, 4/4, F). Last 20 min dimmer.
set -e; S=2026-12-18-bw-fairy-tale-friends; O=release/$S; T=$(mktemp -d); mkdir -p $O
DIMLOOPS=5 tools/long.sh ep/bwd_fairytale.js "python3 ep/bwd_fairytale_music.py" $T/$S 90
cp $T/$S/$S.mp4 $O/
THUMBDY=140 STILL=114 OW=1280 OH=720 node ep/bwd_fairytale.js $T/bg.png
OW=1280 OH=720 node tools/thumb2.js $T/bg.png $O/$S-thumbnail.png "Fairy Tale Friends" "Black & White Baby Sensory · 90 min"
ffmpeg -v error -y -i $O/$S-thumbnail.png -q:v 2 $O/$S-thumbnail.jpg
ls -la $O
