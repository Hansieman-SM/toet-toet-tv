#!/bin/bash
# Learning series #43 (THEMES #41) – Can You Find It? (December, winter – position words): Where Is Kiki? with Little Truck Toet
# (ep/learn43_whereiskiki.js). Snowy back garden with a fence of little lights; Kiki the kitten plays hide-and-seek: UNDER the bench,
# IN the box, ON the doghouse, BEHIND the snowman, NEXT TO the sled, IN FRONT OF Toet. Hint card with a little position picture,
# slow 3-dot pause, spotlight on Kiki, answer in big letters; recap of the six position words; Kiki hops ON Toet's box, bye-bye.
# New music kiki_long (lib/audio_kiki.py): sneaky-soft tiptoe tune in F – erhu-like bowed lead (new), slit-drum tocks (new),
# felt-harp chords (new), upright pizzicato bass; new sfx 'peekaboo'.
set -e; S=2026-12-21-learn-where-is-kiki; O=release/$S; T=$(mktemp -d); mkdir -p $O
python3 ep/mix.py ep/learn43_whereiskiki.js $T/audio.wav
SUBSCRIBE=1 OW=2560 OH=1440 node ep/learn43_whereiskiki.js | ffmpeg -v error -y -f rawvideo -pix_fmt rgba -s 2560x1440 -r 30 -i - -i $T/audio.wav -c:v libx264 -preset slow -tune animation -crf 16 -pix_fmt yuv420p -c:a aac -b:a 192k -movflags +faststart -shortest $O/$S.mp4
THUMBBG=1 STILL=50 OW=1280 OH=720 node ep/learn43_whereiskiki.js $T/bg.png
OW=1280 OH=720 node tools/thumb2.js $T/bg.png $O/$S-thumbnail.png "Where Is Kiki?" "Can You Find It? with Little Truck Toet"
ffmpeg -v error -y -i $O/$S-thumbnail.png -q:v 2 $O/$S-thumbnail.jpg
rm -rf $T
ls -la $O
