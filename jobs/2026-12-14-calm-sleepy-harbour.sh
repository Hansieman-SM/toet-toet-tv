#!/bin/bash
# Calm 90 min (EN): Sleepy Harbour – a soft pastel harbour in the evening: peach-lilac sky with a sleepy crescent moon, first stars and
# drifting clouds; a little hill with cosy houses whose windows light up one by one; a small striped lighthouse with a friendly face on
# a rocky point – its lamp glows softly and a pale beam sweeps slowly round (no flashing); calm water with moon + lighthouse reflections.
# A wooden pier with a warm lamp post; a seagull on the last pier post tilts its head; a little crab walks slowly along the pier and
# back; a sailboat rocks at its rope, a little tugboat bobs and puffs soft steam rings, a tiny rowing boat drifts at anchor; a seal on a
# striped buoy bobs and claps its flippers once a minute; an otter floats on its back holding a shell; a puffin stands on the lighthouse
# rocks; now and then a little fish jumps and leaves rings (ep/harbour.js) + new music: rocking 6/8 barcarolle in D major – concertina
# lead (new in the calm series), hand-bell chords, rocking low bass, warm pad; ambient small waves lapping, far seagulls, a soft low
# buoy bell now and then (ep/harbour_music.py) + thumbnail
set -e; S=2026-12-14-calm-sleepy-harbour; O=release/$S; B=out/$S; mkdir -p $O
tools/long.sh ep/harbour.js "python3 ep/harbour_music.py" $B 90
mv $B/$S.mp4 $O/$S.mp4
THUMBBG=1 STILL=84 OW=1280 OH=720 node ep/harbour.js $O/bg.png
OW=1280 OH=720 node tools/thumb2.js $O/bg.png $O/$S-thumbnail.png "Sleepy Harbour" "Calm Music for Babies · 90 min"
ffmpeg -v error -y -i $O/$S-thumbnail.png -q:v 2 $O/$S-thumbnail.jpg
rm -f $O/bg.png
ls -la $O
