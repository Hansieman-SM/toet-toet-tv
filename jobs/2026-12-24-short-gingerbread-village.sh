#!/bin/bash
# Short: Gingerbread Village – Little Truck Toet drives into the snowy gingerbread village, a cookie parcel hops onto the doorstep,
# the door opens, a little heart floats up; gingerbread friends wave from the windows, one sleds down the snow hill, the marshmallow
# snowman gets his gumdrop hat fixed (from ep/gingerbread.js, T0=4, 46 s; no text in the source, full 16:9 frame)
set -e; S=2026-12-24-short-gingerbread-village; O=release/$S; mkdir -p $O
python3 ep/gingerbread_music.py $O/music.wav 46
FADEIN=1 FADEOUT=1 DUR=46 T0=4 OW=2560 OH=1440 node ep/gingerbread.js | ffmpeg -v error -y -f rawvideo -pix_fmt rgba -s 2560x1440 -r 30 -i - -i $O/music.wav -map 0:v -map 1:a -af "afade=out:st=42:d=4" -c:v libx264 -preset slow -tune animation -crf 12 -pix_fmt yuv420p -c:a aac -b:a 192k -shortest $O/src.mp4
python3 tools/short.py $O/src.mp4 $O/$S.mp4 --title "Gingerbread Village" --sub "Cosy Christmas evening with Toet!" --colors "#fdeee6,#9a5a34" --thumb-at 27
rm -f $O/src.mp4 $O/music.wav $O/*.bg.png
