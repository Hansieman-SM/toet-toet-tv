#!/bin/bash
# TEST (not for publishing): checks the "next level" pipeline on the runner (Hans approved steps 1+2 on 2026-12-29):
# lib/look.js (lighting layer, default for colour scenes) + lib/sfsynth.py (sampled instruments, GeneralUser GS) + new master in lib/audiolib.py.
set -e
S=2026-12-29-test-next-level; O=release/$S; T=tmp/$S; mkdir -p $O $T
python3 ep/mix.py ep/en35_linepainter.js $T/audio.wav
DUR=30 OW=2560 OH=1440 node ep/en35_linepainter.js | ffmpeg -v error -y -f rawvideo -pix_fmt rgba -s 2560x1440 -r 30 -i - -i $T/audio.wav -t 30 -c:v libx264 -preset medium -tune animation -crf 18 -pix_fmt yuv420p -c:a aac -b:a 192k -movflags +faststart $O/episode-look-test.mp4
(cd lib && python3 -c "
from audiolib import render
from audio_sf_template import sf_template_long
render(40, sf_template_long(40), [], '../$T/tmpl.wav')")
ffmpeg -v error -y -i $T/tmpl.wav -c:a aac -b:a 192k $O/sampled-music-test.m4a
ffmpeg -hide_banner -i $T/audio.wav -af ebur128 -f null - 2>&1 | grep -E "I:" | tail -1
