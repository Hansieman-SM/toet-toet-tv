#!/bin/bash
# Daily B&W sensory #36 (90 min): Hot Air Balloons – ep/bwd_balloons.js (white sky figures with happy faces on black: striped balloon
# with a smiling envelope, polka-dot balloon with a bear cub waving from the basket, puffy cloud blowing a soft breeze, two little birds
# flapping in turn, sun peeking from behind a cloud with turning rays, striped rainbow on two smiling clouds, diamond kite with a
# wiggling bow tail, windmill on a hill with turning sails, looping paper plane with a dotted trail, round electric airship with a quiet
# propeller; drifting cloud outlines, sparkles, rolling hills; outro: two balloons asleep under a crescent moon)
# + ep/bwd_balloons_music.py (harp/vibes/guitar + soft breeze, 3/4, D). Last 20 min dimmer.
set -e; S=2026-12-10-bw-hot-air-balloons; O=release/$S; mkdir -p $O
DIMLOOPS=5 tools/long.sh ep/bwd_balloons.js "python3 ep/bwd_balloons_music.py" $O 90
rm -f $O/intro.mp4 $O/loop.mp4 $O/outro.mp4 $O/dimin.mp4 $O/dim.mp4 $O/list.txt $O/music.wav $O/music.log
THUMBDY=60 STILL=114 OW=1280 OH=720 node ep/bwd_balloons.js $O/bg.png
OW=1280 OH=720 node tools/thumb2.js $O/bg.png $O/$S-thumbnail.png "Hot Air Balloons" "Black & White Baby Sensory · 90 min"
ffmpeg -v error -y -i $O/$S-thumbnail.png -q:v 2 $O/$S-thumbnail.jpg
rm -f $O/bg.png
ls -la $O
