#!/bin/bash
# Learning series #32 (THEMES #30) – ABC: Music ABC with The Big Four (ep/learn32_music_abc.js).
# A little white bandstand on the savanna on a soft winter afternoon (purple roof, bunting, fairy lights, notes drifting up).
# Per letter (5 s): alphabet strip, letter tile with a stave band, a round drum-head frame with a moving original instrument drawing
# (all with faces), word card; the Big Four take turns ("A is for Accordion!") and then we HEAR that instrument (own synthesized
# sounds). Accordion, Bell, Cymbals, Drum, Egg shaker, Flute, Guitar, Harp, Instruments, Jingle bells, Kazoo, Lullaby, Maracas, Notes,
# Ocarina, Piano, Quiet (shh!), Rattle, Saxophone, Triangle, Ukulele, Violin, Whistle, Xylophone, Yay! (clap), Zither. Tiny copies hop
# onto the bandstand steps; recap 26 tiles, "Well done!", bye-bye before the subscribe pill.
# New music musicabc_long: calm 'little parade' in G – muted trombone lead (new), clavinet off-beats (new), pizz bass, brushes;
# new instrument sfx in lib/audio2.py.
set -e; S=2026-12-10-learn-music-abc; O=release/$S; mkdir -p $O
python3 ep/mix.py ep/learn32_music_abc.js $O/audio.wav
SUBSCRIBE=1 OW=2560 OH=1440 node ep/learn32_music_abc.js | ffmpeg -v error -y -f rawvideo -pix_fmt rgba -s 2560x1440 -r 30 -i - -i $O/audio.wav -c:v libx264 -preset slow -tune animation -crf 16 -pix_fmt yuv420p -c:a aac -b:a 192k -movflags +faststart -shortest $O/$S.mp4
THUMBBG=1 STILL=30 OW=1280 OH=720 node ep/learn32_music_abc.js $O/bg.png
OW=1280 OH=720 node tools/thumb2.js $O/bg.png $O/$S-thumbnail.png "Music ABC" "Learn the Alphabet with The Big Four"
ffmpeg -v error -y -i $O/$S-thumbnail.png -q:v 2 $O/$S-thumbnail.jpg
rm -f $O/audio.wav $O/bg.png
