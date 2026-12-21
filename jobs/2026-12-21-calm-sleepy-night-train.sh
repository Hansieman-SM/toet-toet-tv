#!/bin/bash
# Calm 90 min (EN): Sleepy Night Train – a little smiling electric night train (own design: pastel-blue locomotive with a friendly
# face in the windshield and a soft round lantern on its nose, no smoke) rolls slowly through a snowy winter-night countryside under
# a lilac-navy sky with a sleepy crescent moon, twinkling stars and gentle snowfall. The world scrolls past in parallax layers (far
# snowy hills; a pine forest with a little lit cottage, a turning windmill, a frozen pond with a sleeping duck, an owl in a tree,
# a deer mama + fawn, a snowman, two hares peeking out of the snow, a lamp-lit bench with a sleeping kitten; in front a snowy
# embankment and now and then a stone bridge over a stream). Sleepy passengers in the lit windows: a fox curled up asleep, a bear cub
# with a teddy (waves), an owl reading a book (turns a page), a bunny in a nightcap (nods off), a lamb (yawns); a conductor mouse
# waves from the locomotive (ep/nighttrain.js) + new music: slow rocking 4/4 in D – glass-harmonica lead (new in the calm series),
# reed-harmonium pad, round bass, very soft brushed clickety-clack; ambient rail rumble, a far gentle whistle hum, light winter
# wind (ep/nighttrain_music.py) + thumbnail
set -e; S=2026-12-21-calm-sleepy-night-train; O=release/$S; B=out/$S; mkdir -p $O
tools/long.sh ep/nighttrain.js "python3 ep/nighttrain_music.py" $B 90
mv $B/$S.mp4 $O/$S.mp4
THUMBBG=1 STILL=45 OW=1280 OH=720 node ep/nighttrain.js $O/bg.png
OW=1280 OH=720 node tools/thumb2.js $O/bg.png $O/$S-thumbnail.png "Sleepy Night Train" "Calm Music for Babies · 90 min"
ffmpeg -v error -y -i $O/$S-thumbnail.png -q:v 2 $O/$S-thumbnail.jpg
rm -f $O/bg.png
ls -la $O
