#!/bin/bash
# Daily B&W sensory #45 (THEMES #46, 90 min): Paper Friends – ep/bwd_paper.js (origami crane, paper boat on paper waves, origami fox,
# paper fan, paper-doll bears, origami frog, accordion dachshund, mouse in a paper hat, pop-up heart card, origami bunny; outro bunny +
# crane asleep under a paper moon) + ep/bwd_paper_music.py (vibes/guitar/harp, no ambient, 3/4, B-flat). Last 20 min dimmer.
set -e; S=2026-12-19-bw-paper-friends; O=release/$S; T=$(mktemp -d); mkdir -p $O
DIMLOOPS=5 tools/long.sh ep/bwd_paper.js "python3 ep/bwd_paper_music.py" $T/$S 90
cp $T/$S/$S.mp4 $O/
THUMBDY=98 STILL=42 OW=1280 OH=720 node ep/bwd_paper.js $T/bg.png
OW=1280 OH=720 node tools/thumb2.js $T/bg.png $O/$S-thumbnail.png "Paper Friends" "Black & White Baby Sensory · 90 min"
ffmpeg -v error -y -i $O/$S-thumbnail.png -q:v 2 $O/$S-thumbnail.jpg
ls -la $O
