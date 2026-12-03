#!/bin/bash
# Daily B&W sensory #30 (90 min): Christmas Eve Sleep – ep/bwd_xmaseve.js (white figures with sleepy, happy faces on black: big full
# moon with a smiling face while a tiny sleigh-and-reindeer silhouette flies across it, brick chimney on a snowy roof puffing slow smoke
# curls, sleepy owl on a snowy branch tilting its head (opens its eyes now and then), window with a candle whose flame flickers, two
# smiling bells swinging under a bow with sound arcs, three stacked presents with a kitten asleep on top, glass of milk + cookies left
# out for Santa (one cookie has a bite), letter to Santa floating with its flap opening and a heart seal, little mouse asleep in a
# slipper under a patched blanket, folded paper star lantern swinging with pulsing rays; falling snow + tiny stars at the sides,
# snowy rooftops with lit windows along the bottom; outro: kitten and mouse asleep together on the presents under a crescent moon)
# + ep/bwd_xmaseve_music.py (harp/vibes/cello + soft crackling fireplace, 4/4, D). Last 20 min slowly dimmer.
set -e; S=2026-12-03-bw-christmas-eve-sleep; O=release/$S; mkdir -p $O
DIMLOOPS=5 tools/long.sh ep/bwd_xmaseve.js "python3 ep/bwd_xmaseve_music.py" $O 90
rm -f $O/intro.mp4 $O/loop.mp4 $O/outro.mp4 $O/dimin.mp4 $O/dim.mp4 $O/list.txt $O/music.wav $O/music.log
THUMBDY=92 STILL=114 OW=1280 OH=720 node ep/bwd_xmaseve.js $O/bg.png
OW=1280 OH=720 node tools/thumb2.js $O/bg.png $O/$S-thumbnail.png "Christmas Eve Sleep" "Black & White Baby Sensory · 90 min"
ffmpeg -v error -y -i $O/$S-thumbnail.png -q:v 2 $O/$S-thumbnail.jpg
rm -f $O/bg.png
ls -la $O
