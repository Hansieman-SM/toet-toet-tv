#!/bin/bash
# Calm 90 min (EN, December): Twinkly Christmas Tree – a cosy pastel living room on a snowy Christmas evening: big window with falling
# snow, a sleepy crescent moon and a little snowman outside who blinks and tips his hat now and then; a big soft-green tree with slowly
# twinkling pastel lights, bead garlands, eight smiling baubles swaying gently and a smiling star on top that glows and turns a little;
# a wooden toy train (smiling engine, teddy bear waving from the wagon, little penguin in the carriage) circles the tree every 24 s;
# three presents – now and then the striped one's lid lifts and a little mouse peeks out; a puppy on the rug wags its tail and watches
# the train; a kitten sleeps in a basket by the softly flickering fireplace with three smiling stockings (ep/xmastree.js)
# + new music: rocking 6/8 Christmas-evening lullaby in G – music-box melody, bowed cello (new in the calm series), soft string pad,
# sleigh-bell shimmer, gently crackling fireplace + soft snowy gusts (ep/xmastree_music.py) + thumbnail
set -e; S=2026-12-07-calm-twinkly-christmas-tree; O=release/$S; B=out/$S; mkdir -p $O
tools/long.sh ep/xmastree.js "python3 ep/xmastree_music.py" $B 90
mv $B/$S.mp4 $O/$S.mp4
THUMBBG=1 STILL=34 OW=1280 OH=720 node ep/xmastree.js $O/bg.png
OW=1280 OH=720 node tools/thumb2.js $O/bg.png $O/$S-thumbnail.png "Twinkly Christmas Tree" "Calm Christmas Music · 90 min"
ffmpeg -v error -y -i $O/$S-thumbnail.png -q:v 2 $O/$S-thumbnail.jpg
rm -f $O/bg.png
ls -la $O
