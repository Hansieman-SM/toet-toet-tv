"""Music for Daily B&W #50 Ice Skating Friends: vibes + guitar + celesta, soft wind ambient. Gliding skating waltz, 3/4 in A (key 9)."""
import sys, os; sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'lib')); import bwmusic
bwmusic.make(sys.argv[1], float(sys.argv[2]) if len(sys.argv) > 2 else 120, seed=5050, leads=['vibes', 'guitar', 'celesta'], ambient='wind', key=9, bpm=(60, 68), meter=3)
