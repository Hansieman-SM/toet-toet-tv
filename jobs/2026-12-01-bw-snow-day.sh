#!/bin/bash
# Daily B&W sensory #28 (90 min): Snow Day – ep/bwd_snowday.js (white figures with happy faces on black: snowman with a fluttering
# striped scarf waving a twig arm, big smiling snowflake slowly turning with tiny flakes circling, mittens on a string swinging (heart +
# stripes), bunny on a sled gliding down and back up a slope, bobble hat with a bouncing pompom, cocoa mug with steam curls and bobbing
# marshmallows, ice skate drawing a figure-eight, snow globe with a tiny house and swirling flakes, cosy cottage with a smoking chimney
# and windows switching on/off, puppy in earmuffs catching snowflakes on its tongue; snowy hills with pine outlines, stars, falling
# snow; outro: snowman asleep with his hat tipped over one eye under a crescent moon) + ep/bwd_snowday_music.py (celesta/piano/cello
# + soft winter wind, 3/4, E-flat). Last 20 min slowly dimmer.
set -e; S=2026-12-01-bw-snow-day; O=release/$S; mkdir -p $O
DIMLOOPS=5 tools/long.sh ep/bwd_snowday.js "python3 ep/bwd_snowday_music.py" $O 90
rm -f $O/intro.mp4 $O/loop.mp4 $O/outro.mp4 $O/dimin.mp4 $O/dim.mp4 $O/list.txt $O/music.wav $O/music.log
THUMBDY=118 STILL=114 OW=1280 OH=720 node ep/bwd_snowday.js $O/bg.png
OW=1280 OH=720 node tools/thumb2.js $O/bg.png $O/$S-thumbnail.png "Snow Day" "Black & White Baby Sensory · 90 min"
ffmpeg -v error -y -i $O/$S-thumbnail.png -q:v 2 $O/$S-thumbnail.jpg
rm -f $O/bg.png
ls -la $O
