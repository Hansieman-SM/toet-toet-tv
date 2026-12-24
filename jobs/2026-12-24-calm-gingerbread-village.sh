#!/bin/bash
# Calm 90 min (EN): Gingerbread Village – a cosy pastel gingerbread village on a snowy Christmas evening (own design): four
# gingerbread houses with white icing roofs, candy-dot trim, gumdrops and peppermint door knobs, warm glowing windows with
# gingerbread friends (one waves, one with a pink bow waves and sways, one sips cocoa in a woolly hat, a baby yawns sleepily),
# soft chimney steam, a frosted pine with twinkling lights and a sleepy golden star, candy-cane lamp posts, a sleepy crescent moon
# that peeks now and then, twinkling stars and gentle snowfall. In front a gingerbread friend sleds down a little snow hill and
# pulls the sled back up, another keeps fixing the gumdrop hat of a marshmallow snowman. Twice per loop Little Truck Toet
# (electric, no exhaust) drives slowly along the snowy lane, stops, a cookie parcel hops onto a doorstep, the door opens, the
# parcel slides in, a little heart floats up and Toet drives on (ep/gingerbread.js) + new music: gentle 3/4 waltz in F – alto
# recorder lead (new in the calm series), plucked harp-guitar arpeggios with deep sympathetic strings, soft bowed double bass,
# tiny sleigh-bell shimmer; ambient quiet fireplace crackle (ep/gingerbread_music.py) + thumbnail
set -e; S=2026-12-24-calm-gingerbread-village; O=release/$S; B=out/$S; mkdir -p $O
tools/long.sh ep/gingerbread.js "python3 ep/gingerbread_music.py" $B 90
mv $B/$S.mp4 $O/$S.mp4
THUMBBG=1 STILL=31 OW=1280 OH=720 node ep/gingerbread.js $O/bg.png
OW=1280 OH=720 node tools/thumb2.js $O/bg.png $O/$S-thumbnail.png "Gingerbread Village" "Calm Music for Babies · 90 min"
ffmpeg -v error -y -i $O/$S-thumbnail.png -q:v 2 $O/$S-thumbnail.jpg
rm -f $O/bg.png
ls -la $O
