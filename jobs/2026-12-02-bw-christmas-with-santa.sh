#!/bin/bash
# Daily B&W sensory #29 (90 min): Christmas with Santa – ep/bwd_santa.js (white figures with happy faces on black: round Santa (own
# design: black suit with white fur trim, cloud beard, floppy hat with a swinging pompom) waving a mitten, reindeer with branching antlers,
# flicking ears and a jingle bell on its collar, sleigh with a curly front and a pile of presents gliding with a sparkle trail, present
# whose lid pops up so a smiling star peeks out, Christmas tree with twinkling baubles and a turning star on top, holly wreath with a big
# smiling jingle bell swinging in the middle, striped stocking swinging on its hook with a lollipop bobbing out, dancing gingerbread man,
# rocking candy cane with a bow, big bauble swinging on a ribbon; twinkling sparkles + draped garland with glowing bulbs; outro: Santa
# asleep in his sleigh with his hat drooping under a crescent moon) + ep/bwd_santa_music.py (music box/celesta/cello + soft night
# crickets, 3/4, G). Last 20 min slowly dimmer.
set -e; S=2026-12-02-bw-christmas-with-santa; O=release/$S; mkdir -p $O
DIMLOOPS=5 tools/long.sh ep/bwd_santa.js "python3 ep/bwd_santa_music.py" $O 90
rm -f $O/intro.mp4 $O/loop.mp4 $O/outro.mp4 $O/dimin.mp4 $O/dim.mp4 $O/list.txt $O/music.wav $O/music.log
THUMBDY=92 STILL=114 OW=1280 OH=720 node ep/bwd_santa.js $O/bg.png
OW=1280 OH=720 node tools/thumb2.js $O/bg.png $O/$S-thumbnail.png "Christmas with Santa" "Black & White Baby Sensory · 90 min"
ffmpeg -v error -y -i $O/$S-thumbnail.png -q:v 2 $O/$S-thumbnail.jpg
rm -f $O/bg.png
ls -la $O
