#!/bin/bash
# Episode (EN): The Big Four – What Comes Next? (ep/en20_patterns.js). Early December on the savanna: Ella wants to make the big acacia
# tree festive for a little winter party. New learning concept PATTERNS: Leo strings red–yellow flag bunting, Nico a blue–green paper
# chain, Boris star–heart ornaments (he hangs a heart in the wrong place – everybody giggles kindly, "Oops! Let's fix it!") and Ella round
# paper lanterns red–blue–yellow (ABC pattern). Each time: "What comes next?" + slow 3-dot pause, then the answer flies in. Ella lifts a
# star to the top with her trunk; at dusk the garlands glow; recap of the four patterns; bye-bye (friends walk off before the subscribe pill).
# New music patterns_long: lilting 6/8 in A – handpan ostinato, kora-style harp-lute arpeggios, warm clarinet lead, shaker.
set -e; S=2026-12-02-episode-what-comes-next; O=release/$S; mkdir -p $O
python3 ep/mix.py ep/en20_patterns.js $O/audio.wav
SUBSCRIBE=1 OW=2560 OH=1440 node ep/en20_patterns.js | ffmpeg -v error -y -f rawvideo -pix_fmt rgba -s 2560x1440 -r 30 -i - -i $O/audio.wav -c:v libx264 -preset slow -tune animation -crf 16 -pix_fmt yuv420p -c:a aac -b:a 192k -movflags +faststart -shortest $O/$S.mp4
THUMBBG=1 STILL=109.7 OW=1280 OH=720 node ep/en20_patterns.js $O/bg.png
OW=1280 OH=720 node tools/thumb2.js $O/bg.png $O/$S-thumbnail.png "What Comes Next?" "Patterns with The Big Four"
ffmpeg -v error -y -i $O/$S-thumbnail.png -q:v 2 $O/$S-thumbnail.jpg
rm -f $O/audio.wav $O/bg.png
