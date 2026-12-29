"""TEMPLATE for new episode / learning music with SAMPLED instruments (lib/sfsynth.py) – copy to lib/audio_<slug>.py,
write a NEW melody + chord progression and choose a NEW instrument combination (never reuse this one unchanged).
This one: 104 bpm in F – marimba lead (flute takes over in the B part), nylon-guitar off-beat strums, acoustic bass,
pizzicato answers, glockenspiel sparkles, brush-kit shaker + soft kick. Mixing/reverb/loudness happen later in audiolib.render().
Register in ep/mix.py like the other *_long functions (music: {kind: '<slug>'})."""
import numpy as np
from audio2 import *
from sfsynth import inst, chord, drum

A = [[('C5',1),('A4',1),('F4',2),('A4',1),('C5',1),('D5',2)], [('C5',2),('A4',1),('F4',1),('D4',4)],
     [('D5',1),('C5',1),('A#4',1),('A4',1),('G4',2),('A#4',2)], [('A4',1),('G4',1),('E4',2),('G4',4)]]
AC = ['F', 'Dm', 'A#', 'C']
B = [[('A4',1),('C5',1),('F5',3),('E5',1),('D5',2)], [('C5',1),('D5',1),('C5',1),('A4',1),('F4',4)],
     [('D5',2),('F5',1),('D5',1),('A#4',2),('D5',2)], [('C5',3),('E5',1),('G5',1),('E5',1),('F5',2)]]
BC = ['F', 'Dm', 'A#', 'C']
CH = {'F': ('F2', ['F3','A3','C4']), 'Dm': ('D2', ['D3','F3','A3']), 'A#': ('A#1', ['A#2','D3','F3']), 'C': ('C2', ['C3','E3','G3'])}

def sf_template_long(dur, shift=0):
    E = 60 / 104 / 2; BAR = 8 * E; tr = Track(dur)          # E = one eighth note
    nb = int(dur // BAR); song = []; parts = [(A, AC, 'marimba'), (B, BC, 'flute'), (None, AC, None), (A, AC, 'marimba')]
    i = 0
    while len(song) < nb - 1:
        m, c, lead = parts[i % len(parts)]
        song += [(m[k] if m else None, c[k], lead) for k in range(len(c))]; i += 1
    song = song[:nb - 1] + [([('F5', 8)], 'F', 'marimba')]
    last = len(song) - 1
    for bi, (mel, ch, lead) in enumerate(song):
        t0 = bi * BAR; root, tri = CH[ch]; rf = freq(root, shift); fr = [freq(n, shift + 12) for n in tri]; fin = bi == last
        tr.add(inst('acousticbass', rf, 3.0 if fin else 1.4, 92), t0, 0, .9)
        if fin:
            tr.add(chord('nylon', fr, 3.0, 72, strum=.03), t0, .25, .8)
            tr.add(inst('glockenspiel', freq('F6', shift), 2.0, 60), t0 + .05, -.3, .4)
        else:
            tr.add(inst('acousticbass', rf * 1.5, .9, 80), t0 + 4 * E, 0, .75)
            for k in (0, 3, 4, 7):                                   # off-beat guitar strums
                tr.add(chord('nylon', fr, .8, 66 if k % 2 else 74, strum=.018), t0 + k * E, .3, .55)
            for k in range(8): tr.add(drum('shaker', 50 if k % 2 else 64, 'brush'), t0 + k * E, .25, .35)
            tr.add(drum('kick', 70, 'brush'), t0, 0, .55); tr.add(drum('kick', 58, 'brush'), t0 + 4 * E, 0, .45)
            if bi % 2 == 1:                                          # glockenspiel sparkle into the next bar
                for j, n in enumerate(['C6', 'F6', 'A6', 'C7']): tr.add(inst('glockenspiel', freq(n, shift), .4, 52 + 6 * j), t0 + 7 * E + j * E / 4, -.35, .35)
        if mel:
            p = 0
            for note, ln in mel:
                f = freq(note, shift)
                tr.add(inst(lead, f, ln * E * .95 + (1.5 if fin else 0), 96 if p % 4 == 0 else 84), t0 + p * E, -.1, .9)
                if lead == 'flute': tr.add(inst('marimba', f / 2, ln * E, 60), t0 + p * E, .15, .35)
                p += ln
        elif not fin:                                                # no melody: pizzicato answer phrase
            for k, idx in enumerate([0, 1, 2, 1]): tr.add(inst('pizzicato', fr[idx] * 2, .3, 76), t0 + k * 2 * E, -.2, .6)
    return tr.buf
