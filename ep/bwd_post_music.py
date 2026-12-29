"""Music for Daily B&W #56 Post Office Friends: music box + harp + kalimba, soft fireside crackle. A tidy little letter-writing lullaby, 3/4 in B (key 11)."""
import sys, os; sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'lib')); import bwmusic
bwmusic.make(sys.argv[1], float(sys.argv[2]) if len(sys.argv) > 2 else 120, seed=5656, leads=['musicbox', 'harp', 'kalimba'], ambient='fire', key=11, bpm=(58, 66), meter=3)
