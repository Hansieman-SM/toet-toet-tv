"""Music for Daily B&W #59 Tea Party Friends: celesta + flute + harp, soft evening crickets. A gentle tea-time lullaby, 4/4 in D (key 2)."""
import sys, os; sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'lib')); import bwmusic
bwmusic.make(sys.argv[1], float(sys.argv[2]) if len(sys.argv) > 2 else 120, seed=5959, leads=['celesta', 'flute', 'harp'], ambient='night', key=2, bpm=(58, 66), meter=4)
