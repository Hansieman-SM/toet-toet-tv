"""Music for Daily B&W #57 Art Studio Friends: kalimba + vibes + piano, soft rain on the studio window. A quiet painting-afternoon lullaby, 4/4 in G (key 7)."""
import sys, os; sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'lib')); import bwmusic
bwmusic.make(sys.argv[1], float(sys.argv[2]) if len(sys.argv) > 2 else 120, seed=5757, leads=['kalimba', 'vibes', 'piano'], ambient='rain', key=7, bpm=(56, 64), meter=4)
