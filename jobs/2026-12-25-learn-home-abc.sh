#!/bin/bash
# Learning series #47 (THEMES #45) – ABC: Home ABC with The Big Four (ep/learn47_home_abc.js). Cosy living room on a snowy day
# (striped wallpaper, big window onto the snowy savanna, bookshelf, picture frames, wooden floor); per letter a soft cushion letter
# tile, a round golden picture frame with an original thing from home (all with faces), word card; tiny copies land on the toy
# shelf; recap A–Z. Armchair, Bed, Clock, Door, Envelope, Fireplace, Glasses, Hot-water bottle, Iron, Jigsaw, Key, Lamp, Mirror,
# Nightlight, Oven mitt, Pillow, Quilt, Rug, Sofa, Teapot, Umbrella, Vase, Window, X in a game, Yo-yo, Zebra slippers.
# New music homeabc_long (lib/audio_homeabc.py): shakuhachi-like flute, Rhodes-like tine piano, fretless-style bass, woodblock tick, 4/4 D.
set -e; S=2026-12-25-learn-home-abc; O=release/$S; T=$(mktemp -d); mkdir -p $O
python3 ep/mix.py ep/learn47_home_abc.js $T/audio.wav
SUBSCRIBE=1 OW=2560 OH=1440 node ep/learn47_home_abc.js | ffmpeg -v error -y -f rawvideo -pix_fmt rgba -s 2560x1440 -r 30 -i - -i $T/audio.wav -c:v libx264 -preset slow -tune animation -crf 16 -pix_fmt yuv420p -c:a aac -b:a 192k -movflags +faststart -shortest $O/$S.mp4
THUMBBG=1 STILL=106 OW=1280 OH=720 node ep/learn47_home_abc.js $T/bg.png
OW=1280 OH=720 node tools/thumb2.js $T/bg.png $O/$S-thumbnail.png "Home ABC" "with The Big Four"
ffmpeg -v error -y -i $O/$S-thumbnail.png -q:v 2 $O/$S-thumbnail.jpg
