#!/bin/bash
# Episode (EN): The Big Four – Warm or Cold? (ep/en28_warmcold.js). Grey snowy winter morning on the savanna: the friends meet Bibi
# (new character: tiny white snow bunny with pink ears) shivering by a snowdrift – "Brrr! I'm so cold!". Ella pops up two crates,
# WARM and COLD; each friend finds something in the snow and we ask slowly with a 3-dot pause: snowball (cold), woolly scarf (warm),
# icicles (cold), cocoa (warm). Ella wraps her scarf round Bibi, Leo gives her the cocoa, the sun comes out – "I'm warm now!",
# "Being kind keeps us warm!", recap card WARM / COLD, bye-bye. Learning moment: WARM and COLD (opposites), sorting, being kind.
# New music warmcold_long (lib/audio_warmcold.py): cosy 3/4 waltz in E-flat – euphonium lead, clavichord waltz chords, pizzicato
# bass, brushes, icy glass bells; new sfx shiver / sip / sunglow / wrap.
set -e; S=2026-12-16-episode-warm-or-cold; O=release/$S; mkdir -p $O
python3 ep/mix.py ep/en28_warmcold.js $O/audio.wav
SUBSCRIBE=1 OW=2560 OH=1440 node ep/en28_warmcold.js | ffmpeg -v error -y -f rawvideo -pix_fmt rgba -s 2560x1440 -r 30 -i - -i $O/audio.wav -c:v libx264 -preset slow -tune animation -crf 16 -pix_fmt yuv420p -c:a aac -b:a 192k -movflags +faststart -shortest $O/$S.mp4
THUMBBG=1 STILL=108 OW=1280 OH=720 node ep/en28_warmcold.js $O/bg.png
OW=1280 OH=720 node tools/thumb2.js $O/bg.png $O/$S-thumbnail.png "Warm or Cold?" "Being kind with The Big Four"
ffmpeg -v error -y -i $O/$S-thumbnail.png -q:v 2 $O/$S-thumbnail.jpg
rm -f $O/audio.wav $O/bg.png
