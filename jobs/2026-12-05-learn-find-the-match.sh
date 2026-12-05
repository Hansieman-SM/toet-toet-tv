#!/bin/bash
# Learning series #28 (THEMES #26) – Can You Find It? (December): Find the Match! Winter Pairs with The Big Four (ep/learn28_pairs.js).
# Pink winter dusk on the snowy savanna: per round Ella holds up one picture card and three cards pop up – one exactly the same, two a
# little bit different (colour / pattern / something missing). "Which one is the same?" + 3-dot pause, the twin glows, a dotted line
# joins the pair, "The same!" + pair word. Mitten, bobble hat, boot, snowman, gingerbread friend, sock; recap grid "Pairs!", bye-bye.
# New music pairs_long: gentle 4/4 snow-globe stroll in F – harmonium lead, harp arpeggios, soft bass, brushes, sleigh-bell shimmer.
set -e; S=2026-12-05-learn-find-the-match; O=release/$S; mkdir -p $O
python3 ep/mix.py ep/learn28_pairs.js $O/audio.wav
SUBSCRIBE=1 OW=2560 OH=1440 node ep/learn28_pairs.js | ffmpeg -v error -y -f rawvideo -pix_fmt rgba -s 2560x1440 -r 30 -i - -i $O/audio.wav -c:v libx264 -preset slow -tune animation -crf 16 -pix_fmt yuv420p -c:a aac -b:a 192k -movflags +faststart -shortest $O/$S.mp4
THUMBBG=1 STILL=24.0 OW=1280 OH=720 node ep/learn28_pairs.js $O/bg.png
OW=1280 OH=720 node tools/thumb2.js $O/bg.png $O/$S-thumbnail.png "Find the Match!" "Can You Find It? with The Big Four"
ffmpeg -v error -y -i $O/$S-thumbnail.png -q:v 2 $O/$S-thumbnail.jpg
rm -f $O/audio.wav $O/bg.png
