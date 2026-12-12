"""Music for Daily B&W #38 Snowy Owl Night: flute + celesta + cello with a soft winter wind. Hushed 3/4 lullaby in E-flat."""
import sys, os; sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'lib')); import bwmusic
bwmusic.make(sys.argv[1], float(sys.argv[2]) if len(sys.argv) > 2 else 120, seed=3838, leads=['flute', 'celesta', 'cello'], ambient='wind', key=3, bpm=(58, 66), meter=3)
