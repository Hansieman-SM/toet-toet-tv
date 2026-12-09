#!/bin/bash
# Episode (EN): The Big Four – Sorry, Nico! (ep/en24_sorry.js). Snowy December morning on the savanna: Nico the Rhino builds a snowman –
# 1 BIG, 2 MEDIUM, 3 SMALL snowball, stick arms, carrot nose, red scarf – "My snowman!" (feeling card HAPPY). Boris the Buffalo (blue
# woolly hat) comes running, slides on a patch of ice, can't stop and – poof! – bumps the snowman over (gentle, comedic). Pause question
# "How does Nico feel?" – "Sad." (feeling card SAD). "What can Boris say?" – "I'm sorry, Nico." – "That's okay, Boris." All four build
# a new snowman together (BIG – Ella, MEDIUM – Leo, SMALL – Boris, carrot – Nico, Boris gives his own hat): "It's even better!" (HAPPY).
# Recap card SAD -> "I'm sorry." -> HAPPY, bye-bye. Learning moments: feelings, saying sorry + forgiving, sizes big/medium/small, 1-2-3.
# New music sorry_long: warm 4/4 in F – chalumeau clarinet lead, fingerpicked steel-string guitar, bowed cello bass, brushes; a tender
# D-minor passage for the sad part. New sfx: crunch (snow steps), poof (snow puff), roll (snowball rolling).
set -e; S=2026-12-09-episode-sorry-nico; O=release/$S; mkdir -p $O
python3 ep/mix.py ep/en24_sorry.js $O/audio.wav
SUBSCRIBE=1 OW=2560 OH=1440 node ep/en24_sorry.js | ffmpeg -v error -y -f rawvideo -pix_fmt rgba -s 2560x1440 -r 30 -i - -i $O/audio.wav -c:v libx264 -preset slow -tune animation -crf 16 -pix_fmt yuv420p -c:a aac -b:a 192k -movflags +faststart -shortest $O/$S.mp4
THUMBBG=1 STILL=108.5 OW=1280 OH=720 node ep/en24_sorry.js $O/bg.png
OW=1280 OH=720 node tools/thumb2.js $O/bg.png $O/$S-thumbnail.png "Sorry, Nico!" "The Big Four"
ffmpeg -v error -y -i $O/$S-thumbnail.png -q:v 2 $O/$S-thumbnail.jpg
rm -f $O/audio.wav $O/bg.png
