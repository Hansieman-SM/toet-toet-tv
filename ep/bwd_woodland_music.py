"""Music for Daily B&W #32 Woodland Winter: wooden flute + harp with a warm cello and a soft winter wind. 3/4 lullaby in B-flat."""
import sys, os; sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'lib')); import bwmusic
bwmusic.make(sys.argv[1], float(sys.argv[2]) if len(sys.argv) > 2 else 120, seed=3232, leads=['flute', 'harp', 'cello'], ambient='wind', key=-2, bpm=(58, 66), meter=3)
