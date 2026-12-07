"""Music for Daily B&W #34 Sea Shells and Beach: harp + kalimba + soft vibes with gentle sea waves. 3/4 lullaby in C#."""
import sys, os; sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'lib')); import bwmusic
bwmusic.make(sys.argv[1], float(sys.argv[2]) if len(sys.argv) > 2 else 120, seed=3535, leads=['harp', 'kalimba', 'vibes'], ambient='sea', key=1, bpm=(56, 64), meter=3)
