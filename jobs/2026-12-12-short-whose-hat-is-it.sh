#!/bin/bash
# Re-render 2026-12-12: title-card subtitle shortened (overflowed the card), question/clue texts moved down from the top edge (QC).
# Short: Whose Hat Is It? – "Look! Warm hats!", round 1 (Ella has BIG ears -> the earmuff hat floats onto her head) and round 2
# (Nico has a horn -> the horn hat) (from ep/learn34_whose_hat.js, 7.6–47.6 s, full 16:9 frame – contains text + bubbles, so no crop)
set -e; S=2026-12-12-short-whose-hat-is-it; O=release/$S; mkdir -p $O
python3 ep/mix.py ep/learn34_whose_hat.js $O/audio.wav
OW=2560 OH=1440 node ep/learn34_whose_hat.js | ffmpeg -v error -y -f rawvideo -pix_fmt rgba -s 2560x1440 -r 30 -i - -i $O/audio.wav -c:v libx264 -preset slow -tune animation -crf 12 -pix_fmt yuv420p -c:a aac -b:a 192k -shortest $O/full.mp4
ffmpeg -v error -y -ss 7.6 -t 40.0 -i $O/full.mp4 -vf "fade=in:st=0:d=0.5,fade=out:st=39.0:d=1" -af "afade=in:st=0:d=0.5,afade=out:st=38.5:d=1.5" -c:v libx264 -preset slow -tune animation -crf 12 -pix_fmt yuv420p -c:a aac -b:a 192k $O/src.mp4
python3 tools/short.py $O/src.mp4 $O/$S.mp4 --title "Whose Hat Is It?" --sub "Can you find it?" --colors "#fff0f6,#d6336c" --thumb-at 13.0
rm -f $O/full.mp4 $O/src.mp4 $O/audio.wav $O/*.bg.png
