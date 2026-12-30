#!/bin/bash
# Re-render 2026-12-30: whispered countdown numbers moved up and Pip's z's pause during the countdown (they touched the "(whisper)" text).
# Episode (EN): The Big Four – Loud or Quiet? (ep/en36_loudquiet.js). New Year's Eve evening on the snowy savanna, Pip the chick
# asleep in his nest in the lantern acacia. Leo's drum (LOUD), Ella's tiny bell (quiet), Boris's party horn (LOUD), Nico tiptoes
# (quiet) – each with "Is it LOUD or quiet?" + 3-dot pause. Midnight: whispered countdown 5-1, silent star-flowers, "Happy New Year!"
# whispered so Pip can sleep. Recap LOUD / QUIET, good night. Learning: loud vs quiet, counting down 5–1, being considerate.
# New music newyear_long (lib/audio_newyear.py, SAMPLED: celesta/clarinet lead, harp, pizzicato bass, triangle + brushes, 3/4 E-flat);
# new sfx softbell, partyhorn.
set -e; S=2026-12-30-episode-loud-or-quiet; O=release/$S; T=$(mktemp -d); mkdir -p $O
python3 ep/mix.py ep/en36_loudquiet.js $T/audio.wav
SUBSCRIBE=1 OW=2560 OH=1440 node ep/en36_loudquiet.js | ffmpeg -v error -y -f rawvideo -pix_fmt rgba -s 2560x1440 -r 30 -i - -i $T/audio.wav -c:v libx264 -preset slow -tune animation -crf 16 -pix_fmt yuv420p -c:a aac -b:a 192k -movflags +faststart -shortest $O/$S.mp4
THUMBBG=1 STILL=106 OW=1280 OH=720 node ep/en36_loudquiet.js $T/bg.png
OW=1280 OH=720 node tools/thumb2.js $T/bg.png $O/$S-thumbnail.png "Loud or Quiet?" "Happy New Year, Pip!"
ffmpeg -v error -y -i $O/$S-thumbnail.png -q:v 2 $O/$S-thumbnail.jpg
