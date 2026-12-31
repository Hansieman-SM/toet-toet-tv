#!/bin/bash
# Re-render 2026-12-31: the floating letters A B C are now evenly spaced along their arc (A and C overlapped in the QC sheet).
# Daily B&W sensory #58 (THEMES #57, 90 min): Book Friends – ep/bwd_books.js (open book with a turning page, bookworm in a dotted
# book, owl with reading glasses, book stack with a sleepy cat, ribbon bookmark with a tassel, pop-up castle, reading lamp + teddy,
# letters A B C floating out of a book, turning globe, bookshelf with a sliding book + peeking mouse; outro: a closed book asleep
# under the moon) + ep/bwd_books_music.py (piano/harp/guitar + soft fire, 3/4, A). Last 20 min dimmer.
set -e; S=2026-12-31-bw-book-friends; O=release/$S; T=$(mktemp -d); mkdir -p $O
DIMLOOPS=5 tools/long.sh ep/bwd_books.js "python3 ep/bwd_books_music.py" $T/$S 90
cp $T/$S/$S.mp4 $O/
THUMBDY=74 STILL=90 OW=1280 OH=720 node ep/bwd_books.js $T/bg.png
OW=1280 OH=720 node tools/thumb2.js $T/bg.png $O/$S-thumbnail.png "Book Friends" "Black & White Baby Sensory · 90 min"
ffmpeg -v error -y -i $O/$S-thumbnail.png -q:v 2 $O/$S-thumbnail.jpg
ls -la $O
