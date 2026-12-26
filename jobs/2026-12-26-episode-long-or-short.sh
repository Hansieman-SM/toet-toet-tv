#!/bin/bash
# Episode (EN): The Big Four – Long or Short? (ep/en34_scarves.js). Windy winter morning on the snowy savanna; a wicker basket of
# knitted scarves under the acacia, Little Mouse pops out: "Scarves for everyone!" Three rounds: two scarves float onto a white card,
# lined up at the left edge, "Which scarf is LONG/SHORT?" + 3-dot pause → the right one wraps round Ella (long red), Mouse (short blue),
# Nico (long purple). Finale: Leo pulls the last scarf – One! … Five! – "The longest scarf!" – and shares it with Boris.
# Recap LONG / SHORT, bye-bye. Learning moment: long and short (comparing lengths), counting 1–5, sharing.
# New music scarves_long (lib/audio_scarves.py): 3/4 waltz in A – nyckelharpa-like lead, oud-like chords, balalaika-like bass,
# knitting-needle clicks; new sfx yarnpull / scarfwrap / gust.
set -e; S=2026-12-26-episode-long-or-short; O=release/$S; T=$(mktemp -d); mkdir -p $O
python3 ep/mix.py ep/en34_scarves.js $T/audio.wav
SUBSCRIBE=1 OW=2560 OH=1440 node ep/en34_scarves.js | ffmpeg -v error -y -f rawvideo -pix_fmt rgba -s 2560x1440 -r 30 -i - -i $T/audio.wav -c:v libx264 -preset slow -tune animation -crf 16 -pix_fmt yuv420p -c:a aac -b:a 192k -movflags +faststart -shortest $O/$S.mp4
THUMBBG=1 STILL=98 OW=1280 OH=720 node ep/en34_scarves.js $T/bg.png
OW=1280 OH=720 node tools/thumb2.js $T/bg.png $O/$S-thumbnail.png "Long or Short?" "Which scarf is long?"
ffmpeg -v error -y -i $O/$S-thumbnail.png -q:v 2 $O/$S-thumbnail.jpg
