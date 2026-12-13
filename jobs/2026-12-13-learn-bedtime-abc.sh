#!/bin/bash
# Learning series #35 (THEMES #33) – ABC: Bedtime ABC with Little Truck Toet (ep/learn35_bedtime_abc.js). Toet drives along a quiet
# street at dusk (big soft moon, stars, little houses whose windows switch off one by one, street lamp with a moth); per letter a soft
# letter block with a moon + star, a picture card with an own-design bedtime drawing and a word card: Alarm clock, Bath, Cup, Duck,
# Elephant, Flashlight, Glow stars, Hug, I love you, Jammies, Kitten, Lamp, Moon, Nightcap, Owl, Pillow, Quilt, Rocking chair, Slippers,
# Teddy, Unicorn, Van, Window, X is a kiss, Yawn, Zzz; recap A–Z, "Goodnight, everyone!", Toet yawns and rolls home.
# New music bedtimeabc_long: hushed 3/4 lullaby in F – cor anglais lead (new), harp arpeggios, soft bass, warm pad; new sfx kiss / lampclick / hoot.
set -e; S=2026-12-13-learn-bedtime-abc; O=release/$S; mkdir -p $O
python3 ep/mix.py ep/learn35_bedtime_abc.js $O/audio.wav
SUBSCRIBE=1 OW=2560 OH=1440 node ep/learn35_bedtime_abc.js | ffmpeg -v error -y -f rawvideo -pix_fmt rgba -s 2560x1440 -r 30 -i - -i $O/audio.wav -c:v libx264 -preset slow -tune animation -crf 16 -pix_fmt yuv420p -c:a aac -b:a 192k -movflags +faststart -shortest $O/$S.mp4
THUMBBG=1 STILL=74.2 OW=1280 OH=720 node ep/learn35_bedtime_abc.js $O/bg.png
OW=1280 OH=720 node tools/thumb2.js $O/bg.png $O/$S-thumbnail.png "Bedtime ABC" "with Little Truck Toet"
ffmpeg -v error -y -i $O/$S-thumbnail.png -q:v 2 $O/$S-thumbnail.jpg
rm -f $O/audio.wav $O/bg.png
