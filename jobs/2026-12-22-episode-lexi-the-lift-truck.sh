#!/bin/bash
# Episode (EN): Toet's Helper Friends – Lexi the Lift Truck (ep/en31_lexi.js). Snowy December dusk on the village square: the long
# string of Christmas lights is dark and four bulbs are missing. Little Truck Toet brings four new bulbs (red, yellow, green, blue) but
# they have to go up so high. Lexi the Lift Truck (new character: turquoise ELECTRIC bucket truck, lightning badge, orange safety
# stripes, amber roof light, telescopic lift arm with a yellow basket) – "Up, up, up! …and down!" – fetches one bulb at a time from
# Toet's box and clicks it in: "What colour is this bulb?" (3-dot pause) – Red! Yellow! Green! Blue! Kiki counts 3-2-1, the lights
# switch on, snow falls. Recap card RED / YELLOW / GREEN / BLUE, "Merry Christmas!", bye-bye.
# Learning moment: colours, a repeating colour pattern, up and down, helping each other.
# New music lexi_long (lib/audio_lexi.py): bandoneon lead + hang drum, pizzicato bass; new sfx bulbclick / boomhum / lightson.
set -e; S=2026-12-22-episode-lexi-the-lift-truck; O=release/$S; mkdir -p $O
python3 ep/mix.py ep/en31_lexi.js $O/audio.wav
SUBSCRIBE=1 OW=2560 OH=1440 node ep/en31_lexi.js | ffmpeg -v error -y -f rawvideo -pix_fmt rgba -s 2560x1440 -r 30 -i - -i $O/audio.wav -c:v libx264 -preset slow -tune animation -crf 16 -pix_fmt yuv420p -c:a aac -b:a 192k -movflags +faststart -shortest $O/$S.mp4
THUMBBG=1 STILL=104.8 OW=1280 OH=720 node ep/en31_lexi.js $O/bg.png
OW=1280 OH=720 node tools/thumb2.js $O/bg.png $O/$S-thumbnail.png "Lexi the Lift Truck" "Red, yellow, green, blue!"
ffmpeg -v error -y -i $O/$S-thumbnail.png -q:v 2 $O/$S-thumbnail.jpg
rm -f $O/audio.wav $O/bg.png
