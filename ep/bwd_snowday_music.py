"""Music for Daily B&W #28 Snow Day: celesta + felt piano + cello, soft winter wind. 3/4, gentle in E-flat."""
import sys, os; sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'lib')); import bwmusic
bwmusic.make(sys.argv[1], float(sys.argv[2]) if len(sys.argv) > 2 else 120, seed=2828, leads=['celesta', 'piano', 'cello'], ambient='wind', key=3, bpm=(60, 68), meter=3)
