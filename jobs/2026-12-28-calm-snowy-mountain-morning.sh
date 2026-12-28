#!/bin/bash
# Re-render 2026-12-28: the two skating bunnies now follow each other (they no longer meet in the middle of the figure-eight).
# Calm 90 min (EN): Snowy Mountain Morning – a soft pastel winter morning in the mountains (ep/mountain.js): a big sleepy smiling
# sun with slowly turning rays, drifting clouds, three snowy peaks and a lilac ridge with snowy pines; a gondola cable across the
# sky with two round cable cars gliding up and down (waving goat kid + red panda, marmot + raccoon); a wooden chalet with a snowy
# roof, heart shutters, soft chimney steam and a red panda sipping cocoa in the window; in front two bunnies in scarves skating
# slow figure-eights on a frozen lake, a marmot popping out of its burrow with a little whistle note, a goat kid hopping from
# rock to rock; twice per loop Little Truck Toet (electric, no exhaust) drives along the snowy road, stops to say hello (a heart
# floats up) and drives on; gentle snowfall. New music (ep/mountain_music.py): unhurried 4/4 in D – flugelhorn lead (new in the
# calm series), picked double-course mandolin, soft bassoon bass, distant tuned alpine cowbells; ambient light mountain breeze.
set -e; S=2026-12-28-calm-snowy-mountain-morning; O=release/$S; B=out/$S; mkdir -p $O
tools/long.sh ep/mountain.js "python3 ep/mountain_music.py" $B 90
mv $B/$S.mp4 $O/$S.mp4
THUMBBG=1 STILL=28 OW=1280 OH=720 node ep/mountain.js $O/bg.png
OW=1280 OH=720 node tools/thumb2.js $O/bg.png $O/$S-thumbnail.png "Snowy Mountain Morning" "Calm Music for Babies · 90 min"
ffmpeg -v error -y -i $O/$S-thumbnail.png -q:v 2 $O/$S-thumbnail.jpg
rm -f $O/bg.png
ls -la $O
