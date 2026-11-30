"""Music for Daily B&W #27 Teddy Bear Picnic: felt piano + flute + kalimba, soft garden birds. 4/4, gentle in F."""
import sys, os; sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'lib')); import bwmusic
bwmusic.make(sys.argv[1], float(sys.argv[2]) if len(sys.argv) > 2 else 120, seed=2727, leads=['piano', 'flute', 'kalimba'], ambient='forest', key=5, bpm=(62, 70), meter=4)
