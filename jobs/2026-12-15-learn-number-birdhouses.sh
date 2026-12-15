#!/bin/bash
# Learning series #37 (THEMES #35) – Can You Find It? (December, winter): Number Birdhouses with Little Truck Toet (ep/learn37_birdhouses.js).
# Snowy winter garden: ten numbered birdhouses (two rows of five, shuffled 6 2 9 4 1 / 8 3 10 5 7) on a big bare tree. Per round a little
# bird lands on Toet's cargo box with a hint card (numeral + dots), "I live in number 3!", "Can you find number 3?" + 3-dot pause, the
# house glows, the bird flies in and peeks out, the number word appears. Rounds: 3 robin, 7 blue tit, 1 sparrow, 5 cardinal, 9 finch,
# 10 little owl. Recap 1–10, "Well done!", bye-bye. Learning moment: number recognition 1–10.
# New music birdhouse_long: gentle 4/4 'bird-hop' tune in D – autoharp lead + autoharp strums (new), guiro scrape (new), pizzicato bass.
set -e; S=2026-12-15-learn-number-birdhouses; O=release/$S; mkdir -p $O
python3 ep/mix.py ep/learn37_birdhouses.js $O/audio.wav
SUBSCRIBE=1 OW=2560 OH=1440 node ep/learn37_birdhouses.js | ffmpeg -v error -y -f rawvideo -pix_fmt rgba -s 2560x1440 -r 30 -i - -i $O/audio.wav -c:v libx264 -preset slow -tune animation -crf 16 -pix_fmt yuv420p -c:a aac -b:a 192k -movflags +faststart -shortest $O/$S.mp4
THUMBBG=1 STILL=24 OW=1280 OH=720 node ep/learn37_birdhouses.js $O/bg.png
OW=1280 OH=720 node tools/thumb2.js $O/bg.png $O/$S-thumbnail.png "Number Birdhouses" "Can You Find It? with Little Truck Toet"
ffmpeg -v error -y -i $O/$S-thumbnail.png -q:v 2 $O/$S-thumbnail.jpg
rm -f $O/audio.wav $O/bg.png
