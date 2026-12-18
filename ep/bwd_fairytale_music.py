"""Music for Daily B&W #44 Fairy Tale Friends: harp + flute + celesta, soft night ambient. Storybook lullaby, 4/4 in F (key 5)."""
import sys, os; sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'lib')); import bwmusic
bwmusic.make(sys.argv[1], float(sys.argv[2]) if len(sys.argv) > 2 else 120, seed=4545, leads=['harp', 'flute', 'celesta'], ambient='night', key=5, bpm=(60, 68), meter=4)
