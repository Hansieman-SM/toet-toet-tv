"""Music for Daily B&W #31 Toy Train Ride: nylon guitar + music box with a warm cello, no ambient. 4/4, gentle 'chugging' lullaby in A."""
import sys, os; sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'lib')); import bwmusic
bwmusic.make(sys.argv[1], float(sys.argv[2]) if len(sys.argv) > 2 else 120, seed=3131, leads=['guitar', 'musicbox', 'cello'], ambient='none', key=9, bpm=(60, 68), meter=4)
