"""Music for Daily B&W #47 Pirate Friends: piano + flute + cello with soft sea waves. Gentle rocking 3/4 lullaby in A (key 9)."""
import sys, os; sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'lib')); import bwmusic
bwmusic.make(sys.argv[1], float(sys.argv[2]) if len(sys.argv) > 2 else 120, seed=4848, leads=['piano', 'flute', 'cello'], ambient='sea', key=9, bpm=(58, 66), meter=3)
