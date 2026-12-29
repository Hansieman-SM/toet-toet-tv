#!/bin/bash
# Episode (EN): Toet's Helper Friends – Lina the Line Painter (ep/en35_linepainter.js). Bright winter morning in the village; Kiki
# Re-render 2026-12-29: the stripe numbers 1–5 now sit just above the crossing (they touched the bottom edge of the frame).
# the kitten wants to cross the road, a little car whooshes past, there is no crossing. Lina the Line Painter (new character: sky-blue
# ELECTRIC road-marking truck, white paint drum, yellow telescopic paint arm) sprays five white stripes across the road – One! … Five!
# "How many stripes?" + 3-dot pause → "Five!" (stripes glow + numbers). Toet stops and waits, Kiki looks left… looks right… and crosses.
# Recap: the crossing with 1–5 + "Look left, look right!", bye-bye. Learning: counting 1–5, stripes, crossing the road safely, waiting.
# New music linepaint_long (lib/audio_linepaint.py): 4/4 in F – bawu-like free-reed flute, guzheng-like zither with glissandi,
# plucked upright bass, brush snare; new sfx paintspray / armout / stripe.
set -e; S=2026-12-29-episode-lina-the-line-painter; O=release/$S; T=$(mktemp -d); mkdir -p $O
python3 ep/mix.py ep/en35_linepainter.js $T/audio.wav
SUBSCRIBE=1 OW=2560 OH=1440 node ep/en35_linepainter.js | ffmpeg -v error -y -f rawvideo -pix_fmt rgba -s 2560x1440 -r 30 -i - -i $T/audio.wav -c:v libx264 -preset slow -tune animation -crf 16 -pix_fmt yuv420p -c:a aac -b:a 192k -movflags +faststart -shortest $O/$S.mp4
THUMBBG=1 STILL=77 OW=1280 OH=720 node ep/en35_linepainter.js $T/bg.png
OW=1280 OH=720 node tools/thumb2.js $T/bg.png $O/$S-thumbnail.png "Lina the Line Painter" "Count the stripes!"
ffmpeg -v error -y -i $O/$S-thumbnail.png -q:v 2 $O/$S-thumbnail.jpg
