#!/bin/bash
# Episode (EN): Toet's Helper Friends – Suzy the Street Sweeper (ep/en37_sweeper.js). New Year's morning in the snowy village:
# the road is full of colourful confetti and streamers after the party ("Messy!"). Suzy the Street Sweeper (new character:
# mint-green ELECTRIC street sweeper, round cab with a windscreen face, hopper window that fills with confetti, spinning round
# brush, tiny water sprayer) sweeps the road – "Swish, swish!" – "Is the road messy or clean?" + 3-dot pause → "Clean!".
# "We tidy up together!", she backs away with three beeps; recap card MESSY / CLEAN, bye-bye. Learning: opposites messy/clean,
# tidying up together, saying thank you. New SAMPLED music sweeper_long (lib/audio_sweeper.py): steel drums / ocarina lead,
# clean guitar off-beats, fretless bass, congas + cabasa, 4/4 G 100 bpm; new sfx sweep / gulp / backup.
set -e; S=2027-01-01-episode-suzy-the-street-sweeper; O=release/$S; T=$(mktemp -d); mkdir -p $O
python3 ep/mix.py ep/en37_sweeper.js $T/audio.wav
SUBSCRIBE=1 OW=2560 OH=1440 node ep/en37_sweeper.js | ffmpeg -v error -y -f rawvideo -pix_fmt rgba -s 2560x1440 -r 30 -i - -i $T/audio.wav -c:v libx264 -preset slow -tune animation -crf 16 -pix_fmt yuv420p -c:a aac -b:a 192k -movflags +faststart -shortest $O/$S.mp4
THUMBBG=1 STILL=50 OW=1280 OH=720 node ep/en37_sweeper.js $T/bg.png
OW=1280 OH=720 node tools/thumb2.js $T/bg.png $O/$S-thumbnail.png "Suzy the Street Sweeper" "Messy or clean?"
ffmpeg -v error -y -i $O/$S-thumbnail.png -q:v 2 $O/$S-thumbnail.jpg
