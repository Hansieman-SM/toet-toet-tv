#!/bin/bash
# Short: Snowy Panda Grove – the panda cub rolls through the snow like a little ball and back, panda mama munches bamboo, the crane
# dips its head, the snow monkey in the hot spring opens its eyes, the red panda swings its tail (from ep/pandagrove.js, T0=28, 46 s;
# no text in the source, full 16:9 frame)
set -e; S=2026-12-17-short-snowy-panda-grove; O=release/$S; mkdir -p $O
python3 ep/pandagrove_music.py $O/music.wav 46
FADEIN=1 FADEOUT=1 DUR=46 T0=28 OW=2560 OH=1440 node ep/pandagrove.js | ffmpeg -v error -y -f rawvideo -pix_fmt rgba -s 2560x1440 -r 30 -i - -i $O/music.wav -map 0:v -map 1:a -af "afade=out:st=42:d=4" -c:v libx264 -preset slow -tune animation -crf 12 -pix_fmt yuv420p -c:a aac -b:a 192k -shortest $O/src.mp4
python3 tools/short.py $O/src.mp4 $O/$S.mp4 --title "Snowy Panda Grove" --sub "Calm panda friends!" --colors "#f3eefb,#6a5fa8" --thumb-at 14
rm -f $O/src.mp4 $O/music.wav $O/*.bg.png
