#!/bin/bash
# Calm 90 min (EN): Rainforest at Dusk – a soft pastel rainforest at dusk: peach-lilac sky with a sleepy crescent moon and first stars,
# layered misty jungle hills, two tall jungle trees; a gentle waterfall (with a little smiling rock on top) into a calm pool with ripple
# rings, lily pads and lotus flowers; a tree frog on a lily pad puffs its throat now and then, a sloth hangs from a big branch and waves
# every minute, a toucan tilts its head, a baby monkey swings slowly on a vine, a jaguar cub sleeps on a mossy log (tail tip twitching),
# a hummingbird hovers and darts between two flowers, blue butterflies loop, fireflies twinkle and a soft drizzle comes and goes
# (ep/rainforest.js) + new music: slow 4/4 in A-flat – angklung lead (new in the calm series), wooden slit-drum heartbeat, warm pad,
# low bass; ambient waterfall, rain on leaves, tree-frog chirps, far bird calls (ep/rainforest_music.py) + thumbnail
# Re-render 2026-12-10: QC of the release showed the toucan's head cut at the top edge during the subscribe lift at the end – the
# top-hanging things (branches, toucan, sloth, monkey) and the flowers + hummingbird now stay put while the rest of the scene lifts.
set -e; S=2026-12-10-calm-rainforest-at-dusk; O=release/$S; B=out/$S; mkdir -p $O
tools/long.sh ep/rainforest.js "python3 ep/rainforest_music.py" $B 90
mv $B/$S.mp4 $O/$S.mp4
THUMBBG=1 STILL=60 OW=1280 OH=720 node ep/rainforest.js $O/bg.png
OW=1280 OH=720 node tools/thumb2.js $O/bg.png $O/$S-thumbnail.png "Rainforest at Dusk" "Calm Music for Babies · 90 min"
ffmpeg -v error -y -i $O/$S-thumbnail.png -q:v 2 $O/$S-thumbnail.jpg
rm -f $O/bg.png
ls -la $O
