#!/bin/bash
# Short: Savanna Sunset – the sun sinks low and pink, Ella yawns and dozes off (z z z), the giraffe mama + baby stroll over the plain,
# the zebra drinks at the waterhole, meerkats pop up and Little Truck Toet rolls along the far track
# (from ep/savanna.js, T0=36, 45 s; no text in the source, full 16:9 frame)
set -e; S=2026-11-30-short-savanna-sunset; O=release/$S; mkdir -p $O
python3 ep/savanna_music.py $O/music.wav 45
FADEIN=1 FADEOUT=1 DUR=45 T0=36 OW=2560 OH=1440 node ep/savanna.js | ffmpeg -v error -y -f rawvideo -pix_fmt rgba -s 2560x1440 -r 30 -i - -i $O/music.wav -map 0:v -map 1:a -af "afade=out:st=41:d=4" -c:v libx264 -preset slow -tune animation -crf 12 -pix_fmt yuv420p -c:a aac -b:a 192k -shortest $O/src.mp4
python3 tools/short.py $O/src.mp4 $O/$S.mp4 --title "Savanna Sunset" --sub "Say good night with The Big Four!" --colors "#fff1e6,#e0708f" --thumb-at 30
rm -f $O/src.mp4 $O/music.wav $O/*.bg.png
