#!/bin/bash
# Calm 90 min (EN): Savanna Sunset – a pastel savanna at golden-pink sunset: the big sleepy sun slowly sinks behind the far hills (the sky
# turns pink-lilac, a sleepy crescent moon, first stars and fireflies appear) and rises again within the loop; The Big Four (Leo the Lion,
# Ella the Elephant, Boris the Buffalo, Nico the Rhino) stand together in the warm grass, breathe slowly, blink and take turns to yawn and
# doze off (z z z); acacia tree with a nest of three baby birds bobbing their heads; giraffe mama + baby walking slowly across the far plain
# and back; birds flying home in a V; three meerkats popping up from their burrow; a zebra at the waterhole swishing its tail and dipping
# its head to drink (ripple rings); long grass swaying; Little Truck Toet (electric, no exhaust) rolls along the far track once per loop
# (ep/savanna.js) + new music: warm marimba broken chords, kalimba melody, soft hand-drum heartbeat, bowed double-bass pad, evening
# crickets and a distant bird now and then (slow 4/4, 58 bpm, E-flat major; ep/savanna_music.py) + English thumbnail
set -e; S=2026-11-30-calm-savanna-sunset; O=release/$S; B=out/$S; mkdir -p $O
tools/long.sh ep/savanna.js "python3 ep/savanna_music.py" $B 90
mv $B/$S.mp4 $O/$S.mp4
THUMBBG=1 STILL=74 OW=1280 OH=720 node ep/savanna.js $O/bg.png
OW=1280 OH=720 node tools/thumb2.js $O/bg.png $O/$S-thumbnail.png "Savanna Sunset" "Calm Sleepy Music · 90 min"
ffmpeg -v error -y -i $O/$S-thumbnail.png -q:v 2 $O/$S-thumbnail.jpg
rm -f $O/bg.png
ls -la $O
