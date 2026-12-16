#!/bin/bash
# rev2 (QC): shepherd's hut moved down + smaller, smoke curls kept low – the smoke touched the top edge in the first render.
# Daily B&W sensory #42 (90 min): Sleepy Sheep – ep/bwd_sheep.js (white woolly friends with gentle faces on black: sheep grazing
# (black face, curly fleece, head dips and comes up chewing), lamb hopping on the spot, sheep jumping back and forth over a little
# fence (a star pops up at every landing), ram with curly horns nodding, knitting basket with a face (needles click, striped scarf waves),
# black-and-white sheepdog puppy wagging + head tilt, shepherd's hut on wheels with smoke curls (a lamb peeks out of the window),
# crescent moon with a woolly sheep-cloud drifting past, sheep bell on a ribbon bow swinging with sound rings, spinning wheel turning a
# fluffy wool cloud into thread; drifting wool tufts, stars at the sides, rolling hill line with clover; outro mama sheep + lamb asleep
# in the grass under a crescent moon) + ep/bwd_sheep_music.py (guitar/celesta/flute + soft night crickets, 4/4, G). Last 20 min dimmer.
set -e; S=2026-12-16-bw-sleepy-sheep; O=release/$S; mkdir -p $O
DIMLOOPS=5 tools/long.sh ep/bwd_sheep.js "python3 ep/bwd_sheep_music.py" $O 90
rm -f $O/intro.mp4 $O/loop.mp4 $O/outro.mp4 $O/dimin.mp4 $O/dim.mp4 $O/list.txt $O/music.wav $O/music.log
THUMBDY=72 STILL=114 OW=1280 OH=720 node ep/bwd_sheep.js $O/bg.png
OW=1280 OH=720 node tools/thumb2.js $O/bg.png $O/$S-thumbnail.png "Sleepy Sheep" "Black & White Baby Sensory · 90 min"
ffmpeg -v error -y -i $O/$S-thumbnail.png -q:v 2 $O/$S-thumbnail.jpg
rm -f $O/bg.png
ls -la $O
