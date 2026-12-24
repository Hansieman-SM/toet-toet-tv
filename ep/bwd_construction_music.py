"""Music for Daily B&W #51 Construction Friends: piano + kalimba + cello, no ambient. Gentle building-blocks lullaby, 4/4 in C (key 0)."""
import sys, os; sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'lib')); import bwmusic
bwmusic.make(sys.argv[1], float(sys.argv[2]) if len(sys.argv) > 2 else 120, seed=5151, leads=['piano', 'kalimba', 'cello'], ambient='none', key=0, bpm=(60, 68), meter=4)
