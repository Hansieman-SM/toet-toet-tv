#!/bin/bash
# Episode (EN): Toet's Helper Friends – Molly the Mixer (ep/en27_mixer.js). Mild winter day, the snow has melted: a big muddy puddle
# blocks the dirt path to the park and Kiki the kitten's paws get wet. Molly the Mixer (new character: purple ELECTRIC cement mixer,
# lightning badge, white drum with purple spiral stripes that turns round and round, hopper + fold-down chute) pours three stepping
# stones (ONE, TWO, THREE). Kiki pokes one – still SOFT, a paw print! Wait… wait… (sun moves, clock ticks, stones dry) – knock, knock:
# now it is HARD. "Is the stone soft or hard?" – "Hard!". Kiki hops across 1-2-3, thank you, recap card SOFT / HARD, bye-bye.
# Learning moment: SOFT and HARD, waiting (patience), counting to three.
# New music mixer_long: rolling 6/8 'round and round' tune in G – bass-clarinet lead, agogo bells, cabasa shaker, upright bass;
# new sfx pour / knock / squish.
set -e; S=2026-12-15-episode-molly-the-mixer; O=release/$S; mkdir -p $O
python3 ep/mix.py ep/en27_mixer.js $O/audio.wav
SUBSCRIBE=1 OW=2560 OH=1440 node ep/en27_mixer.js | ffmpeg -v error -y -f rawvideo -pix_fmt rgba -s 2560x1440 -r 30 -i - -i $O/audio.wav -c:v libx264 -preset slow -tune animation -crf 16 -pix_fmt yuv420p -c:a aac -b:a 192k -movflags +faststart -shortest $O/$S.mp4
THUMBBG=1 STILL=66 OW=1280 OH=720 node ep/en27_mixer.js $O/bg.png
OW=1280 OH=720 node tools/thumb2.js $O/bg.png $O/$S-thumbnail.png "Molly the Mixer" "Soft or hard?"
ffmpeg -v error -y -i $O/$S-thumbnail.png -q:v 2 $O/$S-thumbnail.jpg
rm -f $O/audio.wav $O/bg.png
