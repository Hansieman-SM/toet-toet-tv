"""Music for Daily B&W #54 Treehouse Friends: vibes + flute + guitar, soft forest birds. A light treetop waltz, 3/4 in E (key 4)."""
import sys, os; sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'lib')); import bwmusic
bwmusic.make(sys.argv[1], float(sys.argv[2]) if len(sys.argv) > 2 else 120, seed=5454, leads=['vibes', 'flute', 'guitar'], ambient='forest', key=4, bpm=(60, 68), meter=3)
