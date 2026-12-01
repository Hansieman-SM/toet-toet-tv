#!/bin/bash
# Episode (EN): Toet's Helper Friends – Polly the Post Van (ep/en19_postvan.js). Snowy December day: Polly the Post Van (new character:
# red ELECTRIC post van, lightning badge, letter-and-heart emblem, round roof light, a sack of colourful letters on the roof rack) has
# too many letters; they hop into Little Truck Toet's cargo box and he delivers them in two snowy streets – learning moment COLOURS:
# "Which door is blue?" + 3-dot pause, the letter flies into the matching door and a friend opens (bunny, kitten, puppy, little bear,
# mouse, duckling); recap of the six colours, "Thank you!", bye-bye in the evening. New music postvan_long: muted trumpet lead,
# celesta answers, walking upright bass, brushes, sleigh-bell shimmer (swung 4/4 in B-flat).
set -e; S=2026-12-01-episode-polly-the-post-van; O=release/$S; mkdir -p $O
python3 ep/mix.py ep/en19_postvan.js $O/audio.wav
SUBSCRIBE=1 OW=2560 OH=1440 node ep/en19_postvan.js | ffmpeg -v error -y -f rawvideo -pix_fmt rgba -s 2560x1440 -r 30 -i - -i $O/audio.wav -c:v libx264 -preset slow -tune animation -crf 16 -pix_fmt yuv420p -c:a aac -b:a 192k -movflags +faststart -shortest $O/$S.mp4
THUMBBG=1 STILL=21 OW=1280 OH=720 node ep/en19_postvan.js $O/bg.png
OW=1280 OH=720 node tools/thumb2.js $O/bg.png $O/$S-thumbnail.png "Polly the Post Van" "Match the colors with Toet!"
ffmpeg -v error -y -i $O/$S-thumbnail.png -q:v 2 $O/$S-thumbnail.jpg
rm -f $O/audio.wav $O/bg.png
