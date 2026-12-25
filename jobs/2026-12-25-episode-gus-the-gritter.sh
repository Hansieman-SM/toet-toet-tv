#!/bin/bash
# Episode (EN): Toet's Helper Friends – Gus the Gritter (ep/en33_gritter.js). Frosty winter morning on the snowy road; three ice
# patches – Little Truck Toet's wheels spin and he slides back ("Whoa! It's slippery!"), Kiki waits across the road. Gus the Gritter
# (new: orange ELECTRIC gritter truck, sand hopper with a round level window, curly sand blower, snow-chain tyres): "My hopper is
# FULL of sand!" – whoosh, sand on each patch (One! Two! Three!), the hopper goes down; "Is Gus's hopper full or empty?" + 3-dot
# pause → "Empty!"; Toet drives safely across. Recap FULL / EMPTY, bye-bye.
# Learning moment: full and empty, counting 1-2-3, slippery ice and how sand helps, helping each other.
# New music gritter_long (lib/audio_gritter.py): cuatro-like lead, mbira-like thumb piano, sousaphone-like bass, shaker, 2/4 G;
# new sfx sandblow / icecreak / hopperthud.
set -e; S=2026-12-25-episode-gus-the-gritter; O=release/$S; T=$(mktemp -d); mkdir -p $O
python3 ep/mix.py ep/en33_gritter.js $T/audio.wav
SUBSCRIBE=1 OW=2560 OH=1440 node ep/en33_gritter.js | ffmpeg -v error -y -f rawvideo -pix_fmt rgba -s 2560x1440 -r 30 -i - -i $T/audio.wav -c:v libx264 -preset slow -tune animation -crf 16 -pix_fmt yuv420p -c:a aac -b:a 192k -movflags +faststart -shortest $O/$S.mp4
THUMBBG=1 STILL=65.4 OW=1280 OH=720 node ep/en33_gritter.js $T/bg.png
OW=1280 OH=720 node tools/thumb2.js $T/bg.png $O/$S-thumbnail.png "Gus the Gritter" "Full or empty?"
ffmpeg -v error -y -i $O/$S-thumbnail.png -q:v 2 $O/$S-thumbnail.jpg
