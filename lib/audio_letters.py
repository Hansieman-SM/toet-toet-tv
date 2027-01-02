"""Music + sfx for "Letter Hunt!" (learning series #55, Can You Find It? – letters, with Little Truck Toet).
SAMPLED instruments (lib/sfsynth.py, GeneralUser GS): a curious, light 3/4 in D at 108 bpm (Q = one beat, 3 per bar).
Lead: piccolo (A part) with a bassoon answer (B part) – new combination; jazz guitar plays soft chords on beats 2 and 3,
upright (acoustic) bass on beat 1, bongos + claves tiptoe along. Mixing/reverb/loudness in audiolib.render().
New sfx: 'tiletap' (a soft wooden tap + little bell when the letter tile appears), 'findglow' (a warm rising shimmer when
the hidden letter lights up)."""
import numpy as np
from audio2 import *
from sfsynth import inst, chord, drum

# melodies in beats (3 per bar)
A = [[('F#5',1),('A5',1),('D6',1)], [('C#6',2),('A5',1)], [('B5',1),('A5',1),('G5',1)], [('F#5',3)],
     [('E5',1),('F#5',1),('G5',1)], [('A5',2),('F#5',1)], [('E5',1),('D5',1),('E5',1)], [('D5',2),('-',1)]]
AC = ['D', 'A', 'G', 'D', 'Em', 'D', 'A', 'D']
B = [[('A3',2),('B3',1)], [('D4',2),('F#4',1)], [('E4',1),('D4',1),('B3',1)], [('A3',3)],
     [('G3',1),('B3',1),('D4',1)], [('F#4',2),('E4',1)], [('D4',1),('C#4',1),('E4',1)], [('D4',3)]]
BC = ['D', 'Bm', 'G', 'D', 'G', 'D', 'A', 'D']
CH = {'D': ('D2', ['D3','F#3','A3']), 'A': ('A1', ['C#3','E3','A3']), 'G': ('G1', ['B2','D3','G3']),
      'Em': ('E2', ['E3','G3','B3']), 'Bm': ('B1', ['B2','D3','F#3'])}

def letters_long(dur, shift=0):
    Q = 60 / 108; BAR = 3 * Q; tr = Track(dur)
    nb = int(dur // BAR); song = []; parts = [(A, AC, 'piccolo'), (B, BC, 'bassoon'), (None, ['D', 'G', 'A', 'D'], None), (A, AC, 'piccolo')]
    i = 0
    while len(song) < nb - 1:
        m, c, lead = parts[i % len(parts)]
        song += [(m[k] if m else None, c[k], lead) for k in range(len(c))]; i += 1
    song = song[:nb - 1] + [([('D6', 3)], 'D', 'piccolo')]
    last = len(song) - 1
    for bi, (mel, ch, lead) in enumerate(song):
        t0 = bi * BAR; root, tri = CH[ch]; rf = freq(root, shift); fr = [freq(n, shift + 12) for n in tri]; fin = bi == last
        if fin:
            tr.add(inst('acousticbass', rf, 3.0, 86), t0, 0, .85)
            tr.add(chord('jazzguitar', fr, 3.0, 66, strum=.05), t0, .3, .55)
            tr.add(drum('bongolo', 60), t0, -.2, .45)
        else:
            tr.add(inst('acousticbass', rf, 1.2, 90), t0, 0, .85)
            if bi % 2: tr.add(inst('acousticbass', rf * 1.5, .5, 70), t0 + 2 * Q, 0, .6)
            for k in (1, 2): tr.add(chord('jazzguitar', fr, .4, 60 if k == 1 else 54, strum=.015), t0 + k * Q, .3, .45)
            tr.add(drum('bongolo', 58), t0, -.25, .4); tr.add(drum('bongohi', 46), t0 + Q, -.25, .35); tr.add(drum('bongohi', 50), t0 + 2 * Q, -.25, .35)
            if bi % 2 == 0: tr.add(drum('claves', 44), t0 + 1.5 * Q, .25, .3)
        if mel:
            p = 0
            for note, ln in mel:
                if note != '-':
                    g = .5 if lead == 'piccolo' else .7
                    tr.add(inst(lead, freq(note, shift), ln * Q * .92 + (1.4 if fin else 0), 90 if p == 0 else 78), t0 + p * Q, -.1, g)
                p += ln
        elif not fin:                                             # no melody: little piccolo echoes on the chord
            for k, idx in enumerate([0, 1, 2]): tr.add(inst('piccolo', fr[idx] * 2, .3, 56), t0 + k * Q + Q * .5, -.3, .3)
    return tr.buf

def tiletap():
    n = int(.9*SR); t = tt(n)
    knock = band(rng.standard_normal(n), 500, 2200) * np.exp(-t/.018) * .35
    bell = (np.sin(2*np.pi*1568*t) + .4*np.sin(2*np.pi*3136*t)) * np.exp(-t/.35) * .12 * (t > .04)
    return knock + bell

def findglow():
    n = int(1.6*SR); t = tt(n)
    f = 520 * 2 ** (t / 1.6 * 1.0)
    s = sum(np.sin(2*np.pi*np.cumsum(f * m)/SR) / (j + 1) for j, m in enumerate([1, 1.5, 2]))
    sh = band(rng.standard_normal(n), 3000, 9000) * .05 * (.5 + .5*np.sin(2*np.pi*11*t))
    return (s * .12 + sh) * np.minimum(t/.2, 1) * np.clip((1.6 - t)/.6, 0, 1)

NAMED.update({'tiletap': tiletap, 'findglow': findglow})
