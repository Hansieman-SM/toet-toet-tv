"""Music for Daily B&W #45 Paper Friends: vibes + guitar + harp, no ambient. Light, folded-paper lullaby, 3/4 in B-flat (key -2)."""
import sys, os; sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'lib')); import bwmusic
bwmusic.make(sys.argv[1], float(sys.argv[2]) if len(sys.argv) > 2 else 120, seed=4646, leads=['vibes', 'guitar', 'harp'], ambient='none', key=-2, bpm=(58, 66), meter=3)
