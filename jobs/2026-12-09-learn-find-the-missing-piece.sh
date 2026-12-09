#!/bin/bash
# Learning series #31 (THEMES #29) – Can You Find It? (December): Find the Missing Piece! Winter Puzzles with Little Truck Toet (ep/learn31_puzzle.js).
# Soft snowy winter day: Little Truck Toet (electric) parks next to a big wooden puzzle board on an easel; on the right a tall wooden
# rack holds three loose jigsaw pieces. Per round a winter picture appears with ONE jigsaw-shaped hole, "Which piece fits?" + slow
# 3-dot pause, then the right piece glows, slides into the hole with a soft wooden click, the picture comes alive and its word appears.
# Rounds: SNOWMAN, MITTEN, SLED, PENGUIN, HOUSE, BIRD. Recap of all six pictures with their words, "Bye-bye, puzzles!" and Toet rolls
# away before the subscribe pill.
# New music puzzle_long: gentle 6/8 'thinking' tune in A – tine-glock lead (new), pizzicato string section off-beats (new),
# pizzicato bass, warm pad, soft woodblock tocks; new sfx: wooden puzzle click + slide.
set -e; S=2026-12-09-learn-find-the-missing-piece; O=release/$S; mkdir -p $O
python3 ep/mix.py ep/learn31_puzzle.js $O/audio.wav
SUBSCRIBE=1 OW=2560 OH=1440 node ep/learn31_puzzle.js | ffmpeg -v error -y -f rawvideo -pix_fmt rgba -s 2560x1440 -r 30 -i - -i $O/audio.wav -c:v libx264 -preset slow -tune animation -crf 16 -pix_fmt yuv420p -c:a aac -b:a 192k -movflags +faststart -shortest $O/$S.mp4
THUMBBG=1 STILL=22.1 OW=1280 OH=720 node ep/learn31_puzzle.js $O/bg.png
OW=1280 OH=720 node tools/thumb2.js $O/bg.png $O/$S-thumbnail.png "Find the Missing Piece!" "Can You Find It? with Little Truck Toet"
ffmpeg -v error -y -i $O/$S-thumbnail.png -q:v 2 $O/$S-thumbnail.jpg
rm -f $O/audio.wav $O/bg.png
