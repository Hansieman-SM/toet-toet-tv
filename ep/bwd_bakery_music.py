"""Music for Daily B&W #37 Busy Bakery: piano + kalimba + guitar, no ambient. Cosy unhurried 4/4 in A."""
import sys, os; sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'lib')); import bwmusic
bwmusic.make(sys.argv[1], float(sys.argv[2]) if len(sys.argv) > 2 else 120, seed=3737, leads=['piano', 'kalimba', 'guitar'], ambient='none', key=-3, bpm=(60, 68), meter=4)
