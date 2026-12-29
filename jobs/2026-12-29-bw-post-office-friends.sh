#!/bin/bash
# Daily B&W sensory #56 (THEMES #55, 90 min): Post Office Friends – ep/bwd_post.js (round-topped postbox that gulps a letter,
# envelope that flaps its flap like wings, hopping parcel with a ribbon bow, wavy-edged stamp with a heart, little ELECTRIC mail van
# with letters peeking out of the roof hatch, carrier pigeon with a satchel, bear in a postman's cap on a bicycle with a letter basket,
# balance scale tipping between a parcel and a hopping mouse, mailbag with a peeking kitten, rubber stamp that leaves a heart print;
# outro: the postbox asleep under the moon with the pigeon asleep on top)
# + ep/bwd_post_music.py (music box/harp/kalimba + soft fireside crackle, 3/4, B). Last 20 min dimmer.
set -e; S=2026-12-29-bw-post-office-friends; O=release/$S; T=$(mktemp -d); mkdir -p $O
DIMLOOPS=5 tools/long.sh ep/bwd_post.js "python3 ep/bwd_post_music.py" $T/$S 90
cp $T/$S/$S.mp4 $O/
THUMBDY=50 STILL=102 OW=1280 OH=720 node ep/bwd_post.js $T/bg.png
OW=1280 OH=720 node tools/thumb2.js $T/bg.png $O/$S-thumbnail.png "Post Office Friends" "Black & White Baby Sensory · 90 min"
ffmpeg -v error -y -i $O/$S-thumbnail.png -q:v 2 $O/$S-thumbnail.jpg
ls -la $O
