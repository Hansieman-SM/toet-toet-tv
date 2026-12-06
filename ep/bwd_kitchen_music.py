"""Music for Daily B&W #33 Kitchen Friends: soft piano + nylon guitar with a little music box and a cosy crackling stove. 4/4 lullaby in A."""
import sys, os; sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'lib')); import bwmusic
bwmusic.make(sys.argv[1], float(sys.argv[2]) if len(sys.argv) > 2 else 120, seed=3434, leads=['piano', 'guitar', 'musicbox'], ambient='fire', key=-3, bpm=(58, 66), meter=4)
