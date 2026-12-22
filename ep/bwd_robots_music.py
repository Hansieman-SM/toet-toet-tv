"""Music for Daily B&W #48 Friendly Robots: musicbox + vibes + flute, no ambient. Gentle tick-tock lullaby, 4/4 in E (key 4)."""
import sys, os; sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'lib')); import bwmusic
bwmusic.make(sys.argv[1], float(sys.argv[2]) if len(sys.argv) > 2 else 120, seed=4949, leads=['musicbox', 'vibes', 'flute'], ambient='none', key=4, bpm=(58, 66), meter=4)
