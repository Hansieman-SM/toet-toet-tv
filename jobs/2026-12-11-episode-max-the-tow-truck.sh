#!/bin/bash
# Episode (EN): Toet's Helper Friends – Max the Tow Truck (ep/en25_max.js). Snowy December day: Lulu (new character: round pink ELECTRIC
# little car) is stuck with her nose in a snowdrift, wheels spinning. Little Truck Toet tries to PUSH – she only gets stuck more.
# Max the Tow Truck (new character: orange ELECTRIC tow truck, lightning badge, amber beacon, boom + pulley + hook on a winch cable)
# reverses in (beep, beep), lowers his hook and PULLS: "One! Two! Three!" – POP, Lulu is free. "Is Max pushing or pulling?" – "Pulling!".
# Recap card PUSH (away) / PULL (towards), thank you, bye-bye. Learning moment: PUSH and PULL, counting to three, asking for help.
# New music towtruck_long: swung 'road shuffle' in C – twangy clean electric-guitar lead (tremolo + slap-back), palm-muted chugs,
# walking upright bass, brushes; new sfx winch / hookclink / spin.
set -e; S=2026-12-11-episode-max-the-tow-truck; O=release/$S; mkdir -p $O
python3 ep/mix.py ep/en25_max.js $O/audio.wav
SUBSCRIBE=1 OW=2560 OH=1440 node ep/en25_max.js | ffmpeg -v error -y -f rawvideo -pix_fmt rgba -s 2560x1440 -r 30 -i - -i $O/audio.wav -c:v libx264 -preset slow -tune animation -crf 16 -pix_fmt yuv420p -c:a aac -b:a 192k -movflags +faststart -shortest $O/$S.mp4
THUMBBG=1 STILL=62 OW=1280 OH=720 node ep/en25_max.js $O/bg.png
OW=1280 OH=720 node tools/thumb2.js $O/bg.png $O/$S-thumbnail.png "Max the Tow Truck" "Push or pull?"
ffmpeg -v error -y -i $O/$S-thumbnail.png -q:v 2 $O/$S-thumbnail.jpg
rm -f $O/audio.wav $O/bg.png
