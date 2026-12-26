#!/bin/bash
# Learning series #48 (THEMES #46) – Counting: 10 Little Owls with The Big Four (ep/learn48_owls.js). Calm blue winter dusk; one long
# Re-render 2026-12-26: the owls now fly off to the moon before the end card appears (no overlap).
# snowy bough of a forked old tree across the picture (little icicles), the friends underneath. Ten little owls (own design: ear tufts,
# big eyes with sleepy lids, chevron belly, each its own feather colour + knitted bobble scarf) glide in from the moon one by one,
# land on their spot and hoot – ten notes going up. Tray of 10 owl faces, numeral + word; at TEN a little owl tune together;
# recap 1–10; good night, the friends walk off.
# New music owls_long (lib/audio_owls.py): slow 4/4 in B-flat – fujara-like overtone flute, bandura-like plucks, wing-brush swishes,
# low bowed drone; new sfx owlhoot:NOTE, flap.
set -e; S=2026-12-26-learn-10-little-owls; O=release/$S; T=$(mktemp -d); mkdir -p $O
python3 ep/mix.py ep/learn48_owls.js $T/audio.wav
SUBSCRIBE=1 OW=2560 OH=1440 node ep/learn48_owls.js | ffmpeg -v error -y -f rawvideo -pix_fmt rgba -s 2560x1440 -r 30 -i - -i $T/audio.wav -c:v libx264 -preset slow -tune animation -crf 16 -pix_fmt yuv420p -c:a aac -b:a 192k -movflags +faststart -shortest $O/$S.mp4
THUMBBG=1 STILL=90 OW=1280 OH=720 node ep/learn48_owls.js $T/bg.png
OW=1280 OH=720 node tools/thumb2.js $T/bg.png $O/$S-thumbnail.png "10 Little Owls" "Count with The Big Four"
ffmpeg -v error -y -i $O/$S-thumbnail.png -q:v 2 $O/$S-thumbnail.jpg
