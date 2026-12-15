"""Music for Daily B&W #41 Aussie Friends: harp + vibes + cello with soft forest birds. Gentle 3/4 lullaby in D."""
import sys, os; sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'lib')); import bwmusic
bwmusic.make(sys.argv[1], float(sys.argv[2]) if len(sys.argv) > 2 else 120, seed=4242, leads=['harp', 'vibes', 'cello'], ambient='forest', key=2, bpm=(60, 68), meter=3)
