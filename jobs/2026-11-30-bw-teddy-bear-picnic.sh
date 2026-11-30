#!/bin/bash
# Daily B&W sensory #27 (90 min): Teddy Bear Picnic – ep/bwd_teddy.js (white figures with happy faces on black: teddy bear waving on a
# checked picnic blanket, wicker basket whose lid lifts so an apple peeks out, apple rocking with a fluttering leaf, teacup on a saucer
# with steam curls, sandwich triangle with a bite that grows back, diamond kite with a bow tail, balloon bobbing on a curly string,
# striped ball bouncing with squash + stretch, smiling sun with turning rays, honey pot with a dripping lid and a circling bee;
# grass tufts with daisies, stars, drifting dandelion seeds; outro: teddy asleep on the picnic blanket under a striped cover and a
# crescent moon) + ep/bwd_teddy_music.py (piano/flute/kalimba + soft garden birds, 4/4, F). Last 20 min slowly dimmer.
set -e; S=2026-11-30-bw-teddy-bear-picnic; O=release/$S; mkdir -p $O
DIMLOOPS=5 tools/long.sh ep/bwd_teddy.js "python3 ep/bwd_teddy_music.py" $O 90
rm -f $O/intro.mp4 $O/loop.mp4 $O/outro.mp4 $O/dimin.mp4 $O/dim.mp4 $O/list.txt $O/music.wav $O/music.log
THUMBDY=78 STILL=114 OW=1280 OH=720 node ep/bwd_teddy.js $O/bg.png
OW=1280 OH=720 node tools/thumb2.js $O/bg.png $O/$S-thumbnail.png "Teddy Bear Picnic" "Black & White Baby Sensory · 90 min"
ffmpeg -v error -y -i $O/$S-thumbnail.png -q:v 2 $O/$S-thumbnail.jpg
rm -f $O/bg.png
ls -la $O
