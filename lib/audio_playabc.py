"""Music for "Playground ABC" (learning #53, ABC with Little Truck Toet in a snowy park playground).
SAMPLED instruments (lib/sfsynth.py, GeneralUser GS): a bright, bouncy 6/8 in A at 92 dotted-quarter feel (E = one eighth).
Lead: recorder (A part) and glockenspiel (B part) – new combination; banjo picks the chords, tuba plays the bass on the
two big beats, tambourine shakes on beat 1, claves tap the off-beats. Mixing/reverb/loudness happen in audiolib.render()."""
import numpy as np
from audio2 import *
from sfsynth import inst, chord, drum

A = [[('E5',2),('C#5',1),('A4',2),('C#5',1)], [('E5',3),('F#5',3)], [('E5',2),('D5',1),('B4',2),('D5',1)], [('C#5',3),('A4',3)],
     [('A4',1),('B4',1),('C#5',1),('D5',2),('E5',1)], [('F#5',2),('E5',1),('C#5',3)], [('B4',2),('C#5',1),('D5',2),('B4',1)], [('A4',6)]]
AC = ['A', 'D', 'E', 'A', 'A', 'F#m', 'E', 'A']
B = [[('C#6',3),('B5',2),('A5',1)], [('F#5',3),('A5',3)], [('B5',2),('A5',1),('G#5',2),('E5',1)], [('A5',6)]]
BC = ['F#m', 'D', 'E', 'A']
CH = {'A': ('A1', ['A3','C#4','E4']), 'D': ('D2', ['D3','F#3','A3']), 'E': ('E2', ['E3','G#3','B3']), 'F#m': ('F#1', ['F#3','A3','C#4'])}

def playabc_long(dur, shift=0):
    E = 60 / 92 / 3 * 1.5; BAR = 6 * E; tr = Track(dur)
    nb = int(dur // BAR); song = []; parts = [(A, AC, 'recorder'), (B, BC, 'glockenspiel'), (None, BC, None), (A, AC, 'recorder')]
    i = 0
    while len(song) < nb - 1:
        m, c, lead = parts[i % len(parts)]
        song += [(m[k] if m else None, c[k], lead) for k in range(len(c))]; i += 1
    song = song[:nb - 1] + [([('A5', 6)], 'A', 'recorder')]
    last = len(song) - 1
    for bi, (mel, ch, lead) in enumerate(song):
        t0 = bi * BAR; root, tri = CH[ch]; rf = freq(root, shift); fr = [freq(n, shift) for n in tri]; fin = bi == last
        if fin:
            tr.add(inst('tuba', rf, 2.6, 84), t0, 0, .8); tr.add(chord('banjo', fr, 2.0, 74, strum=.03), t0, .3, .55)
            tr.add(drum('tambourine', 60), t0, .3, .4)
        else:
            tr.add(inst('tuba', rf, E * 2.6, 86), t0, 0, .8); tr.add(inst('tuba', rf * 1.5, E * 2.2, 74), t0 + 3 * E, 0, .7)
            for k, idx in enumerate([0, 2, 1, 0, 2, 1]): tr.add(inst('banjo', fr[idx] * 2, .5, 70 if k % 3 == 0 else 58), t0 + k * E, .28, .42)
            tr.add(drum('tambourine', 54), t0, .3, .32)
            for k in (2, 5): tr.add(drum('claves', 50), t0 + k * E, -.3, .3)
        if mel:
            p = 0
            for note, ln in mel:
                if note != '-':
                    g = .72 if lead == 'recorder' else .55
                    tr.add(inst(lead, freq(note, shift), ln * E * .92 + (1.6 if fin else 0), 90 if p % 3 == 0 else 78), t0 + p * E, -.1, g)
                p += ln
        elif not fin:
            for k, idx in enumerate([0, 1, 2]): tr.add(inst('glockenspiel', fr[idx] * 4, .4, 58), t0 + k * 2 * E + E, -.3, .35)
    return tr.buf
