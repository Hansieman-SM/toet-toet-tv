"""Music for Daily B&W #43 Little Fair: music box + kalimba + celesta, no ambient. Gentle carousel waltz feel, 3/4 in D (key 2)."""
import sys, os; sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'lib')); import bwmusic
bwmusic.make(sys.argv[1], float(sys.argv[2]) if len(sys.argv) > 2 else 120, seed=4444, leads=['musicbox', 'kalimba', 'celesta'], ambient='none', key=2, bpm=(62, 70), meter=3)
