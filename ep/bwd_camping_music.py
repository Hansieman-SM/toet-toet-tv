"""Music for Daily B&W #53 Camping Friends: guitar + kalimba + celesta, soft night crickets. A gentle campfire lullaby, 4/4 in G (key 7)."""
import sys, os; sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'lib')); import bwmusic
bwmusic.make(sys.argv[1], float(sys.argv[2]) if len(sys.argv) > 2 else 120, seed=5353, leads=['guitar', 'kalimba', 'celesta'], ambient='night', key=7, bpm=(58, 66), meter=4)
