#!/bin/bash
# Calm 90 min (EN): Snowy Panda Grove – a soft pastel bamboo grove on a snowy winter evening: lilac-pink-peach sky with a big round
# sleepy moon, misty snow-capped mountains with slow drifting mist bands, gentle snowfall; tall bamboo stalks sway at both sides.
# A quiet stream with a little wooden arched bridge and two softly glowing paper lanterns. Panda mama munches a leafy bamboo stalk
# (a bite every few seconds, then slow chewing); her cub waves and twice per loop rolls slowly through the snow like a ball and back;
# a red panda lies on a snowy plum-blossom branch swinging its striped tail; a white crane stands on one leg in the stream and dips
# its head; two little mandarin ducks glide under the bridge; a snow monkey relaxes in a steaming hot spring with snow on its head;
# a tiny pika peeks out of a snow hole (ep/pandagrove.js) + new music: slow floating 4/4 in G major pentatonic – plucked-zither lead
# (new in the calm series), rolled zither arpeggios, bowed-cello drone pad, round bass, bamboo wind-chime clonks; ambient trickling
# stream + light breeze (ep/pandagrove_music.py) + thumbnail
set -e; S=2026-12-17-calm-snowy-panda-grove; O=release/$S; B=out/$S; mkdir -p $O
tools/long.sh ep/pandagrove.js "python3 ep/pandagrove_music.py" $B 90
mv $B/$S.mp4 $O/$S.mp4
THUMBBG=1 STILL=100 OW=1280 OH=720 node ep/pandagrove.js $O/bg.png
OW=1280 OH=720 node tools/thumb2.js $O/bg.png $O/$S-thumbnail.png "Snowy Panda Grove" "Calm Music for Babies · 90 min"
ffmpeg -v error -y -i $O/$S-thumbnail.png -q:v 2 $O/$S-thumbnail.jpg
rm -f $O/bg.png
ls -la $O
