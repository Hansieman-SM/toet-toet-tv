#!/bin/bash
# Episode (EN): The Big Four – Who Says Tweet? (ep/en22_tweet.js). Sunny winter morning on the savanna: the friends find Pip, a tiny
# blue chick who lost his mama. Pip rides on Ella's head while they listen at three hiding spots – "Quack! Quack!" (reeds: a duck),
# "Baa! Baa!" (big rock: a lamb), "Ribbit! Ribbit!" (hollow log: a frog) – each with "Who says …?" + 3-dot pause + reveal, "Is that
# your mama?" – "No!". At the big tree: "Tweet! Tweet!" – Mama Bird! Pip flies into the nest, hearts, "Thank you, friends!". Recap card
# "Who says what?", bye-bye. Learning moment: animal sounds + helping someone who is lost.
# New music tweet_long: bouncy garden stroll in G – whistle lead, bright plucked arpeggios, upright bass, rim clicks, bird-trill ornament.
set -e; S=2026-12-05-episode-who-says-tweet; O=release/$S; mkdir -p $O
python3 ep/mix.py ep/en22_tweet.js $O/audio.wav
SUBSCRIBE=1 OW=2560 OH=1440 node ep/en22_tweet.js | ffmpeg -v error -y -f rawvideo -pix_fmt rgba -s 2560x1440 -r 30 -i - -i $O/audio.wav -c:v libx264 -preset slow -tune animation -crf 16 -pix_fmt yuv420p -c:a aac -b:a 192k -movflags +faststart -shortest $O/$S.mp4
THUMBBG=1 STILL=105.5 OW=1280 OH=720 node ep/en22_tweet.js $O/bg.png
OW=1280 OH=720 node tools/thumb2.js $O/bg.png $O/$S-thumbnail.png "Who Says Tweet?" "Animal sounds with The Big Four"
ffmpeg -v error -y -i $O/$S-thumbnail.png -q:v 2 $O/$S-thumbnail.jpg
rm -f $O/audio.wav $O/bg.png
