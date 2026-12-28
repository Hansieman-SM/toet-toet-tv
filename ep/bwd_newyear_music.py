"""Music for Daily B&W #55 Calm New Year Sparkles: celesta + vibes + piano, no ambient. A slow, starry New Year's Eve lullaby, 4/4 in A♭ (key 8)."""
import sys, os; sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'lib')); import bwmusic
bwmusic.make(sys.argv[1], float(sys.argv[2]) if len(sys.argv) > 2 else 120, seed=5555, leads=['celesta', 'vibes', 'piano'], ambient='none', key=8, bpm=(56, 64), meter=4)
