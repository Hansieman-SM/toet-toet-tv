"""Music for Daily B&W #46 Christmas Ornaments: celesta + guitar + cello with a soft crackling fireplace. Slow cosy lullaby, 4/4 in E (key 4)."""
import sys, os; sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'lib')); import bwmusic
bwmusic.make(sys.argv[1], float(sys.argv[2]) if len(sys.argv) > 2 else 120, seed=4747, leads=['celesta', 'guitar', 'cello'], ambient='fire', key=4, bpm=(56, 64), meter=4)
