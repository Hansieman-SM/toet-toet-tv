"""Music for Daily B&W #42 Sleepy Sheep: guitar + celesta + flute with soft night crickets. Slow 4/4 lullaby in G (key -5)."""
import sys, os; sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'lib')); import bwmusic
bwmusic.make(sys.argv[1], float(sys.argv[2]) if len(sys.argv) > 2 else 120, seed=4343, leads=['guitar', 'celesta', 'flute'], ambient='night', key=-5, bpm=(56, 64), meter=4)
