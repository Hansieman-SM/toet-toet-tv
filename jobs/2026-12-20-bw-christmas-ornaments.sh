#!/bin/bash
# Daily B&W sensory #46 (THEMES #47, 90 min): Christmas Ornaments – ep/bwd_ornaments.js (rocking horse, nutcracker, glass bird, straw star,
# walnut-shell cradle with a sleeping mouse, knitted mini jumper, gnome, cuckoo clock, orange slice with cinnamon sticks, glass drop with a
# snowy village; outro gnome + glass bird asleep under the moon) + ep/bwd_ornaments_music.py (celesta/guitar/cello, soft fireplace, 4/4, E). Last 20 min dimmer.
set -e; S=2026-12-20-bw-christmas-ornaments; O=release/$S; T=$(mktemp -d); mkdir -p $O
DIMLOOPS=5 tools/long.sh ep/bwd_ornaments.js "python3 ep/bwd_ornaments_music.py" $T/$S 90
cp $T/$S/$S.mp4 $O/
THUMBDY=98 STILL=6 OW=1280 OH=720 node ep/bwd_ornaments.js $T/bg.png
OW=1280 OH=720 node tools/thumb2.js $T/bg.png $O/$S-thumbnail.png "Christmas Ornaments" "Black & White Baby Sensory · 90 min"
ffmpeg -v error -y -i $O/$S-thumbnail.png -q:v 2 $O/$S-thumbnail.jpg
ls -la $O
