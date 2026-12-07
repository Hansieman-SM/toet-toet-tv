#!/bin/bash
# Learning series #30 (THEMES #28) – Counting (December): 10 Gingerbread Cookies with The Big Four (ep/learn30_gingerbread.js).
# Snowy savanna at pink dusk: a little round brick oven with a snowy dome, a puffing chimney, blinking eyes and a door that opens like a
# mouth; above it a long wooden cooling shelf with a garland of twinkling lights. Ten gingerbread friends (red bow tie, blue buttons,
# yellow star, green scarf, purple bobble hat, orange boots, pink heart, white snowflake, rainbow sprinkles, golden crown – all smiling)
# hop out of the oven one by one onto their spot on the shelf. Tray of 10, numeral + number word, rising chime per cookie, TEN!,
# recap 1–10, the stars come out, "Let's share them!", bye-bye (friends walk off before the subscribe pill).
# New music gingerbread_long: cosy 4/4 'bakery stroll' in B-flat – FM bell lead (new), felt piano off-beats, upright bass, brushes,
# wooden-spoon taps (new), oven-timer ding at the end.
set -e; S=2026-12-07-learn-10-gingerbread-cookies; O=release/$S; mkdir -p $O
python3 ep/mix.py ep/learn30_gingerbread.js $O/audio.wav
SUBSCRIBE=1 OW=2560 OH=1440 node ep/learn30_gingerbread.js | ffmpeg -v error -y -f rawvideo -pix_fmt rgba -s 2560x1440 -r 30 -i - -i $O/audio.wav -c:v libx264 -preset slow -tune animation -crf 16 -pix_fmt yuv420p -c:a aac -b:a 192k -movflags +faststart -shortest $O/$S.mp4
THUMBBG=1 STILL=86 OW=1280 OH=720 node ep/learn30_gingerbread.js $O/bg.png
OW=1280 OH=720 node tools/thumb2.js $O/bg.png $O/$S-thumbnail.png "10 Gingerbread Cookies" "Count to 10 with The Big Four"
ffmpeg -v error -y -i $O/$S-thumbnail.png -q:v 2 $O/$S-thumbnail.jpg
rm -f $O/audio.wav $O/bg.png
