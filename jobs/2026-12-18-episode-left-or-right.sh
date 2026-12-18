#!/bin/bash
# Episode (EN): Little Truck Toet – Left or Right? (ep/en29_leftright.js). Snowy December day: Toet brings a smiling star for Kiki's
# tree but doesn't know the way. Olli the Owl (new character) has a map: left, right, left. New picture-map look seen from above with
# arrow signs; at every fork "Which way is left/right?" with a 3-dot pause; at fork 3 Toet goes wrong, a sheep stops him, he tries again;
# the star hops onto Kiki's tree; recap LEFT / RIGHT. Learning moment: left and right, following a route, trying again.
# New music leftright_long (lib/audio_leftright.py): charango (left) and balafon (right) answer each other.
# Working files go to a temporary folder (T), only the final files to the release folder (O).
set -e; S=2026-12-18-episode-left-or-right; O=release/$S; T=$(mktemp -d); mkdir -p $O
python3 ep/mix.py ep/en29_leftright.js $T/audio.wav
SUBSCRIBE=1 OW=2560 OH=1440 node ep/en29_leftright.js | ffmpeg -v error -y -f rawvideo -pix_fmt rgba -s 2560x1440 -r 30 -i - -i $T/audio.wav -c:v libx264 -preset slow -tune animation -crf 16 -pix_fmt yuv420p -c:a aac -b:a 192k -movflags +faststart -shortest $O/$S.mp4
THUMBBG=1 STILL=48 OW=1280 OH=720 node ep/en29_leftright.js $T/bg.png
OW=1280 OH=720 node tools/thumb2.js $T/bg.png $O/$S-thumbnail.png "Left or Right?" "with Little Truck Toet"
ffmpeg -v error -y -i $O/$S-thumbnail.png -q:v 2 $O/$S-thumbnail.jpg
