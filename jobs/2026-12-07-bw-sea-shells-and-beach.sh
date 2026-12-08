#!/bin/bash
# Daily B&W sensory #34 (90 min): Sea Shells and Beach – ep/bwd_beach.js (white beach figures with happy faces on black: scallop shell
# Re-render 2026-12-07: QC showed the sand-castle flag touching the top edge – castle drawn smaller and lower.
# Re-render 2026-12-08: QC of the release showed the sailboat flag only ~28 px from the top edge at its highest bob – sailboat scale .84 -> .74.
# opening so a smiling pearl peeks out, upright spiral shell rocking with ripple rings, sand castle with a waving flag and a door with a
# face, striped bucket with a spade digging and tipping out sand, seagull gliding and flapping, striped beach ball bouncing with squash,
# sun hat with a bow and fluttering ribbon tails, smiling curling wave with foam bubbles, striped beach umbrella with a sun peeking from
# behind, little sailboat bobbing over the waves; sparkles, rising bubbles, rolling wave lines + sand dots; outro: sand castle and spiral
# shell asleep under a crescent moon) + ep/bwd_beach_music.py (harp/kalimba/vibes + gentle sea waves, 3/4, C#). Last 20 min dimmer.
set -e; S=2026-12-07-bw-sea-shells-and-beach; O=release/$S; mkdir -p $O
DIMLOOPS=5 tools/long.sh ep/bwd_beach.js "python3 ep/bwd_beach_music.py" $O 90
rm -f $O/intro.mp4 $O/loop.mp4 $O/outro.mp4 $O/dimin.mp4 $O/dim.mp4 $O/list.txt $O/music.wav $O/music.log
THUMBDY=92 STILL=114 OW=1280 OH=720 node ep/bwd_beach.js $O/bg.png
OW=1280 OH=720 node tools/thumb2.js $O/bg.png $O/$S-thumbnail.png "Sea Shells and Beach" "Black & White Baby Sensory · 90 min"
ffmpeg -v error -y -i $O/$S-thumbnail.png -q:v 2 $O/$S-thumbnail.jpg
rm -f $O/bg.png
ls -la $O
