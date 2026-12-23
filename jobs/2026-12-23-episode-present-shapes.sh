#!/bin/bash
# Episode (EN): The Big Four – Present Shapes (ep/en32_shapes.js). Christmas Eve dusk on the snowy savanna, the big acacia with little
# lights and a star; four wrapped presents in four shapes. Boris – BALL ("It rolls!"), Ella – BOX ("It doesn't roll."), Nico – TUBE
# ("It rolls too!"), Leo – CONE ("Pointy on top!"), each with "What shape is it?" + 3-dot pause. Then they build box + tube + cone
# → "A Christmas tree!", the golden ball on top, night falls, "Merry Christmas!". Recap BALL / BOX / TUBE / CONE, bye-bye.
# Learning moment: 3D shapes, what rolls and what doesn't, building together.
# New music shapetree_long (lib/audio_shapetree.py): bouzouki-like lead + crotales, bowed pad, plucked bass, 6/8 F; sfx boxclunk / crinkle.
set -e; S=2026-12-23-episode-present-shapes; O=release/$S; mkdir -p $O
python3 ep/mix.py ep/en32_shapes.js $O/audio.wav
SUBSCRIBE=1 OW=2560 OH=1440 node ep/en32_shapes.js | ffmpeg -v error -y -f rawvideo -pix_fmt rgba -s 2560x1440 -r 30 -i - -i $O/audio.wav -c:v libx264 -preset slow -tune animation -crf 16 -pix_fmt yuv420p -c:a aac -b:a 192k -movflags +faststart -shortest $O/$S.mp4
THUMBBG=1 STILL=101 OW=1280 OH=720 node ep/en32_shapes.js $O/bg.png
OW=1280 OH=720 node tools/thumb2.js $O/bg.png $O/$S-thumbnail.png "Present Shapes" "Ball, box, tube, cone!"
ffmpeg -v error -y -i $O/$S-thumbnail.png -q:v 2 $O/$S-thumbnail.jpg
rm -f $O/audio.wav $O/bg.png
