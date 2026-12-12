#!/bin/bash
# Daily B&W sensory #38 (90 min): Snowy Owl Night – ep/bwd_snowyowl.js (white winter-night friends with gentle faces on black:
# snowy owl mother + two owlets on a frosty branch, owlet rocking in a crescent-moon swing, snow hare peeking out of a snow hole
# (ears up, nose twitching), fox curled up asleep while a trail of paw prints appears, pine tree with a softly glowing lantern
# (snow slides off a branch), hedgehog asleep against a leaf mound breathing, icicle wind chime with a little star, log cabin with
# a smoking chimney and a window that lights up, big snow-star snowflake slowly turning, tree trunk with a hollow where an owl peeks
# out; soft falling snow, twinkling stars, snowy ground line; outro: the owl family asleep on the branch under a crescent moon)
# + ep/bwd_snowyowl_music.py (flute/celesta/cello + soft wind, 3/4, E-flat). Last 20 min dimmer.
set -e; S=2026-12-12-bw-snowy-owl-night; O=release/$S; mkdir -p $O
DIMLOOPS=5 tools/long.sh ep/bwd_snowyowl.js "python3 ep/bwd_snowyowl_music.py" $O 90
rm -f $O/intro.mp4 $O/loop.mp4 $O/outro.mp4 $O/dimin.mp4 $O/dim.mp4 $O/list.txt $O/music.wav $O/music.log
THUMBDY=60 STILL=114 OW=1280 OH=720 node ep/bwd_snowyowl.js $O/bg.png
OW=1280 OH=720 node tools/thumb2.js $O/bg.png $O/$S-thumbnail.png "Snowy Owl Night" "Black & White Baby Sensory · 90 min"
ffmpeg -v error -y -i $O/$S-thumbnail.png -q:v 2 $O/$S-thumbnail.jpg
rm -f $O/bg.png
ls -la $O
