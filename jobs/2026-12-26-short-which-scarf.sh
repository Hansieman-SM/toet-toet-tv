#!/bin/bash
# Short: Long or Short? – Which scarf is LONG? Which scarf is SHORT? (Ella, Mouse, Nico rounds with the scarf card + 3-dot pauses)
# (job renamed from short-long-or-short: render.yml treats any job name containing "-long-" as a long video)
# (from ep/en34_scarves.js, 26.0 s + 48.0 s = rounds 1–3, full 16:9 frame – contains text + bubbles, so no crop)
set -e; S=2026-12-26-short-which-scarf; O=release/$S; T=$(mktemp -d); mkdir -p $O
python3 ep/mix.py ep/en34_scarves.js $T/audio.wav
OW=2560 OH=1440 node ep/en34_scarves.js | ffmpeg -v error -y -f rawvideo -pix_fmt rgba -s 2560x1440 -r 30 -i - -i $T/audio.wav -c:v libx264 -preset slow -tune animation -crf 12 -pix_fmt yuv420p -c:a aac -b:a 192k -shortest $T/full.mp4
ffmpeg -v error -y -ss 26.0 -t 48.0 -i $T/full.mp4 -vf "fade=in:st=0:d=0.5,fade=out:st=47.0:d=1" -af "afade=in:st=0:d=0.5,afade=out:st=46.5:d=1.5" -c:v libx264 -preset slow -tune animation -crf 12 -pix_fmt yuv420p -c:a aac -b:a 192k $T/src.mp4
python3 tools/short.py $T/src.mp4 $T/$S.mp4 --title "Long or Short?" --sub "Which scarf is long?" --colors "#e7f5ff,#1971c2" --thumb-at 6.5
cp $T/$S.mp4 $T/$S-thumbnail.jpg $O/
