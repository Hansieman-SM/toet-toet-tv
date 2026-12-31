"""Music for Daily B&W #58 Book Friends: piano + harp + guitar, a soft crackling reading-corner fire. A quiet story-time lullaby, 3/4 in A (key 9)."""
import sys, os; sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'lib')); import bwmusic
bwmusic.make(sys.argv[1], float(sys.argv[2]) if len(sys.argv) > 2 else 120, seed=5858, leads=['piano', 'harp', 'guitar'], ambient='fire', key=9, bpm=(54, 62), meter=3)
