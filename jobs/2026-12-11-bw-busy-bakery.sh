#!/bin/bash
# Daily B&W sensory #37 (90 min): Busy Bakery – ep/bwd_bakery.js (white bakery figures with happy faces on black: round bread loaf
# with score marks slowly rising and puffing steam, curly croissant rocking, pretzel wiggling its loops, soft dough ball squished and
# springing back on a board, little baker mouse in a chef's hat whisking in a jug, round brick oven whose door opens to show a glowing
# loaf, muffin tin with three muffins peeking up in turn, flour sack puffing little flour clouds, layered cake on a tall stand with a
# bobbing candle flame, cookie jar whose lid slides off so a cookie peeks out and waves; drifting flour specks, sparkles, a counter
# with a checked cloth edge; outro: bread loaf + croissant asleep under a crescent moon)
# + ep/bwd_bakery_music.py (piano/kalimba/guitar, no ambient, 4/4, A). Last 20 min dimmer.
set -e; S=2026-12-11-bw-busy-bakery; O=release/$S; mkdir -p $O
DIMLOOPS=5 tools/long.sh ep/bwd_bakery.js "python3 ep/bwd_bakery_music.py" $O 90
rm -f $O/intro.mp4 $O/loop.mp4 $O/outro.mp4 $O/dimin.mp4 $O/dim.mp4 $O/list.txt $O/music.wav $O/music.log
THUMBDY=60 STILL=138 OW=1280 OH=720 node ep/bwd_bakery.js $O/bg.png
OW=1280 OH=720 node tools/thumb2.js $O/bg.png $O/$S-thumbnail.png "Busy Bakery" "Black & White Baby Sensory · 90 min"
ffmpeg -v error -y -i $O/$S-thumbnail.png -q:v 2 $O/$S-thumbnail.jpg
rm -f $O/bg.png
ls -la $O
