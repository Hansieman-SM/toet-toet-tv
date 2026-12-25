"""Music for Daily B&W #52 Little Harbour: guitar + celesta + cello, soft sea ambient. Gentle rocking-boat lullaby, 3/4 in D (key 2)."""
import sys, os; sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'lib')); import bwmusic
bwmusic.make(sys.argv[1], float(sys.argv[2]) if len(sys.argv) > 2 else 120, seed=5252, leads=['guitar', 'celesta', 'cello'], ambient='sea', key=2, bpm=(56, 64), meter=3)
