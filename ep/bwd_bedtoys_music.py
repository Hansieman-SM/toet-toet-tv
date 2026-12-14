"""Music for Daily B&W #40 Under the Bed Toys: music box + vibes + piano, no ambient. Gentle 3/4 toy-box waltz in A-flat."""
import sys, os; sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'lib')); import bwmusic
bwmusic.make(sys.argv[1], float(sys.argv[2]) if len(sys.argv) > 2 else 120, seed=4040, leads=['musicbox', 'vibes', 'piano'], ambient='none', key=-4, bpm=(64, 72), meter=3)
