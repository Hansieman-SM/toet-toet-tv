"""Music for Daily B&W #35 Sleepy Bedroom: celesta + harp + cello with very soft night crickets. Slow 4/4 lullaby in F."""
import sys, os; sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'lib')); import bwmusic
bwmusic.make(sys.argv[1], float(sys.argv[2]) if len(sys.argv) > 2 else 120, seed=3636, leads=['celesta', 'harp', 'cello'], ambient='night', key=5, bpm=(52, 60), meter=4)
