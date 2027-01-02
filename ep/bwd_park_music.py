"""Music for Daily B&W #60 Park Friends: music box + vibraphone + cello, a soft breeze. A gentle park-day lullaby, 3/4 in F (key 5)."""
import sys, os; sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'lib')); import bwmusic
bwmusic.make(sys.argv[1], float(sys.argv[2]) if len(sys.argv) > 2 else 120, seed=6060, leads=['musicbox', 'vibes', 'cello'], ambient='wind', key=5, bpm=(60, 68), meter=3)
