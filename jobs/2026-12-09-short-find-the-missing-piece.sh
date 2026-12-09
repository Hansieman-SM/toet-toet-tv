#!/bin/bash
# Short: Find the Missing Piece! – three winter puzzle rounds (sled, penguin, house): "Which piece fits?", 3-dot pause, the piece
# clicks in and the word appears (from ep/learn31_puzzle.js, 44.2–91.6 s, full 16:9 frame – contains text, so no crop)
# Re-render 2026-12-09: QC of the release showed the title "Find the Missing Piece!" running almost edge to edge – shortened to "Missing Piece!".
set -e; S=2026-12-09-short-find-the-missing-piece; O=release/$S; mkdir -p $O
python3 ep/mix.py ep/learn31_puzzle.js $O/audio.wav
OW=2560 OH=1440 node ep/learn31_puzzle.js | ffmpeg -v error -y -f rawvideo -pix_fmt rgba -s 2560x1440 -r 30 -i - -i $O/audio.wav -c:v libx264 -preset slow -tune animation -crf 12 -pix_fmt yuv420p -c:a aac -b:a 192k -shortest $O/full.mp4
ffmpeg -v error -y -ss 44.2 -t 47.4 -i $O/full.mp4 -vf "fade=in:st=0:d=0.5,fade=out:st=46.4:d=1" -af "afade=in:st=0:d=0.5,afade=out:st=45.9:d=1.5" -c:v libx264 -preset slow -tune animation -crf 12 -pix_fmt yuv420p -c:a aac -b:a 192k $O/src.mp4
python3 tools/short.py $O/src.mp4 $O/$S.mp4 --title "Missing Piece!" --sub "Which piece fits?" --colors "#eef6ff,#c2571a" --thumb-at 22.3
rm -f $O/full.mp4 $O/src.mp4 $O/audio.wav $O/*.bg.png
