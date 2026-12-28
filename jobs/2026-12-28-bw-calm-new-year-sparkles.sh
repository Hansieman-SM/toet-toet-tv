#!/bin/bash
# Daily B&W sensory #55 (THEMES #31, 90 min): Calm New Year Sparkles – ep/bwd_newyear.js (soft slow firework that opens like a
# dandelion of stars – no flashing, kitten with a gently turning sparkler, puppy in a party hat with an unrolling party horn,
# sleepy alarm clock creeping to twelve, mouse floating under three balloons, party popper with slowly fluttering confetti,
# panda twirling a ribbon, owl in a party hat staying up late (then yawns), smiling shooting star, penguin ringing a hand bell;
# outro: the clock asleep at midnight under the moon with the owl asleep on top)
# + ep/bwd_newyear_music.py (celesta/vibes/piano, no ambient, 4/4, A♭). Last 20 min dimmer.
set -e; S=2026-12-28-bw-calm-new-year-sparkles; O=release/$S; T=$(mktemp -d); mkdir -p $O
DIMLOOPS=5 tools/long.sh ep/bwd_newyear.js "python3 ep/bwd_newyear_music.py" $T/$S 90
cp $T/$S/$S.mp4 $O/
THUMBDY=96 STILL=114 OW=1280 OH=720 node ep/bwd_newyear.js $T/bg.png
OW=1280 OH=720 node tools/thumb2.js $T/bg.png $O/$S-thumbnail.png "Calm New Year Sparkles" "Black & White Baby Sensory · 90 min"
ffmpeg -v error -y -i $O/$S-thumbnail.png -q:v 2 $O/$S-thumbnail.jpg
ls -la $O
