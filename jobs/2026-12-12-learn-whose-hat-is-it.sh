#!/bin/bash
# Re-render 2026-12-12: title-card subtitle shortened (overflowed the card), question/clue texts moved down from the top edge (QC).
# Learning series #34 (THEMES #32) – Can You Find It? (December, winter): Whose Hat Is It? with The Big Four (ep/learn34_whose_hat.js).
# Snowy savanna morning; a washing line between two snowy posts with five own-design winter hats on clothes pegs; The Big Four below,
# Robin (new little robin) on a snowy stump. Per round: "Which hat is Ella's?" + clue ("Ella has BIG ears!") with a golden ring on the
# feature, slow 3-dot pause, the right hat glows, the peg pops and it floats onto its owner. Rounds: Ella (earmuff hat), Nico (horn hat),
# Leo (the BIG hat), Boris (hat with two holes), Robin (the tiny hat); recap with names, "Well done!", friends walk off, Robin flies away.
# New music hats_long: gentle 3/4 waltz in E – lute lead (new), boomwhacker tube pops (new), pizz bass, warm pad; new sfx peg / hatland.
set -e; S=2026-12-12-learn-whose-hat-is-it; O=release/$S; mkdir -p $O
python3 ep/mix.py ep/learn34_whose_hat.js $O/audio.wav
SUBSCRIBE=1 OW=2560 OH=1440 node ep/learn34_whose_hat.js | ffmpeg -v error -y -f rawvideo -pix_fmt rgba -s 2560x1440 -r 30 -i - -i $O/audio.wav -c:v libx264 -preset slow -tune animation -crf 16 -pix_fmt yuv420p -c:a aac -b:a 192k -movflags +faststart -shortest $O/$S.mp4
THUMBBG=1 STILL=25.0 OW=1280 OH=720 node ep/learn34_whose_hat.js $O/bg.png
OW=1280 OH=720 node tools/thumb2.js $O/bg.png $O/$S-thumbnail.png "Whose Hat Is It?" "Can You Find It? with The Big Four"
ffmpeg -v error -y -i $O/$S-thumbnail.png -q:v 2 $O/$S-thumbnail.jpg
rm -f $O/audio.wav $O/bg.png
