"""Music for Daily B&W #39 Desert Friends: kalimba + nylon guitar + wooden flute with a soft desert wind. Gentle 4/4 lullaby in G."""
import sys, os; sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'lib')); import bwmusic
bwmusic.make(sys.argv[1], float(sys.argv[2]) if len(sys.argv) > 2 else 120, seed=4141, leads=['kalimba', 'guitar', 'flute'], ambient='wind', key=7, bpm=(60, 68), meter=4)
