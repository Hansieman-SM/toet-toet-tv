#!/bin/bash
# Calm 90 min (EN): Dancing Fruit Friends (approved colour sensory idea, 2nd use – clearly different from the Dancing Fruit & Veggies garden):
# a cosy pastel kitchen on a soft snowy December afternoon (winter, no Christmas items) – big window with falling snow, snowy hills, a snowy
# pine, a far-away cottage and a bird feeder where a little round blue bird pecks and bobs its tail; pink polka-dot curtains swaying; a
# sleepy kitten curled up on the windowsill (breathing, ear flick, peeks with one eye now and then); a smiling herb pot, wall clock and a
# framed sun drawing. On the gingham table a big fruit bowl (grapes, banana, orange) and fruit friends around it (pineapple, pear, apple,
# kiwi at the back; strawberry, three little blueberries, clementine, two cherries at the front), a smiling teapot and teacup with steam.
# Everyone sways gently, each fruit friend takes a turn for a little solo (soft hops, arms up, happy eyes), once per loop all dance together
# (ep/fruitbowl.js) + new music: cosy kitchen waltz – pizzicato strings, plucked upright bass, celesta melody with glockenspiel echoes,
# soft brushed snare, quiet clock tick, teacup clink, far-away kettle sigh (3/4, 96 bpm, B-flat major; ep/fruitbowl_music.py) + thumbnail
set -e; S=2026-12-03-calm-dancing-fruit-friends; O=release/$S; B=out/$S; mkdir -p $O
tools/long.sh ep/fruitbowl.js "python3 ep/fruitbowl_music.py" $B 90
mv $B/$S.mp4 $O/$S.mp4
THUMBBG=1 STILL=60 OW=1280 OH=720 node ep/fruitbowl.js $O/bg.png
OW=1280 OH=720 node tools/thumb2.js $O/bg.png $O/$S-thumbnail.png "Dancing Fruit Friends" "Colorful Calm Music · 90 min"
ffmpeg -v error -y -i $O/$S-thumbnail.png -q:v 2 $O/$S-thumbnail.jpg
rm -f $O/bg.png
ls -la $O
