"""Music for Daily B&W #30 Christmas Eve Sleep: harp + vibraphone with a warm cello, soft crackling fireplace. 4/4, slow and hushed in D."""
import sys, os; sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'lib')); import bwmusic
bwmusic.make(sys.argv[1], float(sys.argv[2]) if len(sys.argv) > 2 else 120, seed=3030, leads=['harp', 'vibes', 'cello'], ambient='fire', key=2, bpm=(54, 62), meter=4)
