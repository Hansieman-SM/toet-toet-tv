"""Music + sfx for "Open or Closed?" (The Big Four, episode en38 – Mouse's little hut on a January morning, opposites open/closed).
SAMPLED instruments (lib/sfsynth.py, GeneralUser GS): a sunny, bouncy 4/4 in F at 104 bpm (E = one eighth).
Lead: xylophone (A part) and harmonica (B part) – new combination; steel-string guitar strums on 2 and 4, finger bass on
1 and 3 with little walk-ups, woodblocks (high/low) + shaker keep a light tick-tock. Mixing/reverb/loudness in audiolib.render().
New sfx: 'umbrella' (a soft whoomp + fabric flutter when the umbrella pops open or folds), 'shutter' (two wooden clacks)."""
import numpy as np
from audio2 import *
from sfsynth import inst, chord, drum

A = [[('C5',2),('F5',2),('A5',2),('F5',2)], [('G5',3),('F5',1),('E5',2),('C5',2)], [('D5',2),('F5',2),('A#5',3),('A5',1)], [('G5',6),('-',2)],
     [('A5',2),('C6',2),('A5',2),('F5',2)], [('A#5',2),('A5',2),('G5',2),('E5',2)], [('F5',2),('G5',2),('A5',1),('G5',1),('E5',2)], [('F5',6),('-',2)]]
AC = ['F', 'C', 'A#', 'C', 'F', 'Gm', 'C', 'F']
B = [[('A4',3),('C5',1),('F5',4)], [('E5',3),('D5',1),('C5',4)], [('D5',2),('C5',2),('A#4',2),('D5',2)], [('C5',6),('-',2)],
     [('A4',2),('C5',2),('F5',3),('E5',1)], [('D5',3),('E5',1),('F5',4)], [('G5',2),('E5',2),('C5',2),('E5',2)], [('F5',6),('-',2)]]
BC = ['F', 'C', 'A#', 'F', 'Dm', 'A#', 'C', 'F']
CH = {'F': ('F1', ['F3','A3','C4']), 'C': ('C2', ['E3','G3','C4']), 'A#': ('A#1', ['D3','F3','A#3']),
      'Gm': ('G1', ['D3','G3','A#3']), 'Dm': ('D2', ['D3','F3','A3'])}

def openclosed_long(dur, shift=0):
    E = 60 / 104 / 2; BAR = 8 * E; tr = Track(dur)
    nb = int(dur // BAR); song = []; parts = [(A, AC, 'xylophone'), (B, BC, 'harmonica'), (None, ['F', 'A#', 'C', 'F'], None), (A, AC, 'xylophone')]
    i = 0
    while len(song) < nb - 1:
        m, c, lead = parts[i % len(parts)]
        song += [(m[k] if m else None, c[k], lead) for k in range(len(c))]; i += 1
    song = song[:nb - 1] + [([('F5', 8)], 'F', 'xylophone')]
    last = len(song) - 1
    for bi, (mel, ch, lead) in enumerate(song):
        t0 = bi * BAR; root, tri = CH[ch]; rf = freq(root, shift); fr = [freq(n, shift + 12) for n in tri]; fin = bi == last
        if fin:
            tr.add(inst('fingerbass', rf, 3.0, 86), t0, 0, .85)
            tr.add(chord('steelguitar', fr, 3.0, 70, strum=.05), t0, .3, .6)
            tr.add(drum('woodlo', 60), t0, -.2, .45)
        else:
            tr.add(inst('fingerbass', rf, 1.0, 90), t0, 0, .85)
            tr.add(inst('fingerbass', rf * 1.5, .9, 78), t0 + 4 * E, 0, .7)
            if bi % 2: tr.add(inst('fingerbass', rf * 1.78, .35, 64), t0 + 7 * E, 0, .5)
            for k in (2, 6): tr.add(chord('steelguitar', fr, .6, 64, strum=.02), t0 + k * E, .3, .5)
            for k in (0, 4): tr.add(drum('woodlo', 52), t0 + k * E, -.25, .35)
            for k in (2, 6): tr.add(drum('woodhi', 46), t0 + k * E, -.25, .3)
            for k in range(8): tr.add(drum('shaker', 38 if k % 2 else 48), t0 + k * E, .2, .28)
        if mel:
            p = 0
            for note, ln in mel:
                if note != '-':
                    g = .6 if lead == 'xylophone' else .45
                    tr.add(inst(lead, freq(note, shift), ln * E * .95 + (1.6 if fin else 0), 94 if p % 4 == 0 else 82), t0 + p * E, -.1, g)
                p += ln
        elif not fin:                                              # no melody: a little xylophone answer
            for k, idx in enumerate([0, 1, 2, 1]): tr.add(inst('xylophone', fr[idx] * 2, .3, 64), t0 + k * 2 * E + E, -.3, .38)
    return tr.buf

def umbrella():
    n = int(.9*SR); t = tt(n)
    whoomp = band(rng.standard_normal(n), 120, 900) * np.exp(-t/.12) * .5
    flutter = band(rng.standard_normal(n), 1500, 5000) * (.5 + .5*np.sin(2*np.pi*22*t)) * np.exp(-t/.25) * .12
    return (whoomp + flutter) * np.minimum(t/.01, 1)

def shutter():
    out = np.zeros(int(.7*SR))
    for d, f in ((0, 700), (.22, 560)):
        n = int(.12*SR); t = tt(n); a = int(d*SR)
        out[a:a+n] += (band(rng.standard_normal(n), f, f*3) * .6 + np.sin(2*np.pi*f*t) * .4) * np.exp(-t/.02) * .4
    return out

NAMED.update({'umbrella': umbrella, 'shutter': shutter})
