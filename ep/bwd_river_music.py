"""Music for Daily B&W #26 River and Pond: kalimba + nylon guitar + harp, soft forest/pond birds. 3/4, gentle in B."""
import sys, os; sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'lib')); import bwmusic
bwmusic.make(sys.argv[1], float(sys.argv[2]) if len(sys.argv) > 2 else 120, seed=2626, leads=['kalimba', 'guitar', 'harp'], ambient='forest', key=-1, bpm=(56, 64), meter=3)
