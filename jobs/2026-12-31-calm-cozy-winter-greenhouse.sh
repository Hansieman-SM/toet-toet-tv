#!/bin/bash
# Calm 90 min (EN): Cozy Winter Greenhouse – a warm little glass greenhouse on a snowy winter afternoon (ep/greenhouse.js): snow
# falls outside the panes, string lights twinkle along the roof; a ladybird walks up and down a big leaf, a smiling cactus with a
# pink flower, a snail glides along the potting bench, a mouse rocks in a hanging basket, a hedgehog gardener on a crate waters a
# trough of tulips (they open after the water), a bunny sleeps curled up in a big terracotta pot, a frog puffs its throat in a stone
# basin with a dripping spout, two butterflies + a bumblebee drift by, a robin hops on the snowy sill outside; twice per loop
# Little Truck Toet (electric, no exhaust) drives by outside with a flower pot in his box and stops to say hello.
# New music (ep/greenhouse_music.py, SAMPLED – sfsynth): 3/4 lullaby-waltz in F – vibraphone lead, nylon-guitar fingerpicking,
# warm pad, low harp bass, kalimba answers; ambient: soft fountain drops + room hush.
set -e; S=2026-12-31-calm-cozy-winter-greenhouse; O=release/$S; B=out/$S; mkdir -p $O
tools/long.sh ep/greenhouse.js "python3 ep/greenhouse_music.py" $B 90
mv $B/$S.mp4 $O/$S.mp4
THUMBBG=1 STILL=28 OW=1280 OH=720 node ep/greenhouse.js $O/bg.png
OW=1280 OH=720 node tools/thumb2.js $O/bg.png $O/$S-thumbnail.png "Cozy Winter Greenhouse" "Calm Music for Babies · 90 min"
ffmpeg -v error -y -i $O/$S-thumbnail.png -q:v 2 $O/$S-thumbnail.jpg
rm -f $O/bg.png
ls -la $O
