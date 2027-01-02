#!/bin/bash
# Episode (EN): The Big Four – Open or Closed? (ep/en38_openclosed.js). A bright January morning at Mouse's little round wooden hut on the
# snowy savanna: Leo knocks and Mouse OPENS the door; Boris puts the lid on a present (CLOSED); snow falls and Ella's umbrella pops OPEN;
# a cold wind – Mouse CLOSES the shutters. Each time "Is it open or closed?" + 3-dot pause. Finale: the sun comes out, the snowdrops open,
# Ella closes her umbrella, Mouse opens the present – a striped scarf, "Thank you, Boris!". Recap OPEN / CLOSED, bye-bye.
# New SAMPLED music openclosed_long (lib/audio_openclosed.py): xylophone / harmonica lead, steel-string guitar, finger bass, woodblocks + shaker,
# 4/4 F 104 bpm; new sfx umbrella / shutter.
set -e; S=2027-01-02-episode-open-or-closed; O=release/$S; T=$(mktemp -d); mkdir -p $O
python3 ep/mix.py ep/en38_openclosed.js $T/audio.wav
SUBSCRIBE=1 OW=2560 OH=1440 node ep/en38_openclosed.js | ffmpeg -v error -y -f rawvideo -pix_fmt rgba -s 2560x1440 -r 30 -i - -i $T/audio.wav -c:v libx264 -preset slow -tune animation -crf 16 -pix_fmt yuv420p -c:a aac -b:a 192k -movflags +faststart -shortest $O/$S.mp4
THUMBBG=1 STILL=70 OW=1280 OH=720 node ep/en38_openclosed.js $T/bg.png
OW=1280 OH=720 node tools/thumb2.js $T/bg.png $O/$S-thumbnail.png "Open or Closed?" "The Big Four"
ffmpeg -v error -y -i $O/$S-thumbnail.png -q:v 2 $O/$S-thumbnail.jpg
# v2 2027-01-02: QC fix – friends enter/leave from their own side (no crossing in front of the hut)
