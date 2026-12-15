#!/bin/bash
# Daily B&W sensory #41 (90 min): Aussie Friends – ep/bwd_aussie.js (white Australian animals with gentle faces on black:
# kangaroo mum with a joey popping out of her pouch, koala hugging a gum-tree trunk nibbling a leaf, platypus paddling,
# round wombat waddling, kookaburra laughing on a branch ('ha ha'), echidna sniffing with rising spines, emu bobbing its neck,
# sugar glider floating down like a little kite, cockatoo raising its crest, frill-necked lizard opening its frill;
# drifting gum leaves, stars at the sides, grassy ground line; outro koala + joey asleep in a gum-tree fork under a crescent moon)
# + ep/bwd_aussie_music.py (harp/vibes/cello + soft forest birds, 3/4, D). Last 20 min dimmer.
set -e; S=2026-12-15-bw-aussie-friends; O=release/$S; mkdir -p $O
DIMLOOPS=5 tools/long.sh ep/bwd_aussie.js "python3 ep/bwd_aussie_music.py" $O 90
rm -f $O/intro.mp4 $O/loop.mp4 $O/outro.mp4 $O/dimin.mp4 $O/dim.mp4 $O/list.txt $O/music.wav $O/music.log
THUMBDY=72 STILL=114 OW=1280 OH=720 node ep/bwd_aussie.js $O/bg.png
OW=1280 OH=720 node tools/thumb2.js $O/bg.png $O/$S-thumbnail.png "Aussie Friends" "Black & White Baby Sensory · 90 min"
ffmpeg -v error -y -i $O/$S-thumbnail.png -q:v 2 $O/$S-thumbnail.jpg
rm -f $O/bg.png
ls -la $O
