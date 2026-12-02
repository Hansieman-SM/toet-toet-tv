"""Music for Daily B&W #29 Christmas with Santa: celesta + music box with a warm cello, soft night crickets. 3/4, slow and twinkly in G."""
import sys, os; sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'lib')); import bwmusic
bwmusic.make(sys.argv[1], float(sys.argv[2]) if len(sys.argv) > 2 else 120, seed=2929, leads=['musicbox', 'celesta', 'cello'], ambient='night', key=7, bpm=(56, 64), meter=3)
