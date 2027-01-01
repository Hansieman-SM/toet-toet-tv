"""Music + sfx for "10 Little Icicles" (learning #54, Counting 1–10 with The Big Four under a snowy cabin roof).
SAMPLED instruments (lib/sfsynth.py, GeneralUser GS): a calm, glistening 3/4 in C at 84 bpm (beat = one quarter).
Lead: hammered dulcimer (A part) and pan flute (B part) – new combination; soft electric piano chords on beats 2 and 3,
contrabass on beat 1, a triangle on every first beat and a very soft jingle on beat 3. Mixing/reverb/loudness in audiolib.render().
New sfx: 'iceplink:NOTE' (a glassy drip note when an icicle is finished), 'icegrow' (a soft crystalline shimmer while it grows)."""
import numpy as np
from audio2 import *
from sfsynth import inst, chord, drum

A = [[('E5',2),('G5',1)], [('C6',2),('G5',1)], [('A5',1),('G5',1),('E5',1)], [('D5',3)],
     [('F5',2),('A5',1)], [('G5',2),('E5',1)], [('D5',1),('E5',1),('F5',1)], [('E5',3)],
     [('E5',2),('G5',1)], [('C6',2),('D6',1)], [('E6',1),('D6',1),('C6',1)], [('A5',3)],
     [('F5',2),('D5',1)], [('G5',2),('B4',1)], [('D5',1),('E5',1),('D5',1)], [('C5',3)]]
AC = ['C', 'C', 'Am', 'G', 'F', 'C', 'Dm', 'C', 'C', 'C', 'Am', 'Am', 'F', 'G', 'G', 'C']
B = [[('A5',3)], [('G5',2),('E5',1)], [('F5',2),('D5',1)], [('E5',3)], [('D5',2),('E5',1)], [('F5',2),('A5',1)], [('G5',3)], [('G5',3)]]
BC = ['Am', 'Em', 'F', 'C', 'Dm', 'F', 'G', 'G']
CH = {'C': ('C2', ['C4','E4','G4']), 'Am': ('A1', ['A3','C4','E4']), 'G': ('G1', ['G3','B3','D4']), 'F': ('F1', ['F3','A3','C4']),
      'Dm': ('D2', ['D4','F4','A4']), 'Em': ('E2', ['E4','G4','B4'])}

def icicles_long(dur, shift=0):
    Q = 60 / 84; BAR = 3 * Q; tr = Track(dur)
    nb = int(dur // BAR); song = []; parts = [(A, AC, 'dulcimer'), (B, BC, 'panflute'), (None, ['C', 'Am', 'F', 'G'], None)]
    i = 0
    while len(song) < nb - 1:
        m, c, lead = parts[i % len(parts)]
        song += [(m[k] if m else None, c[k], lead) for k in range(len(c))]; i += 1
    song = song[:nb - 1] + [([('C6', 3)], 'C', 'dulcimer')]
    last = len(song) - 1
    for bi, (mel, ch, lead) in enumerate(song):
        t0 = bi * BAR; root, tri = CH[ch]; rf = freq(root, shift); fr = [freq(n, shift) for n in tri]; fin = bi == last
        if fin:
            tr.add(inst('contrabass', rf, 3.2, 80), t0, 0, .75); tr.add(chord('epiano', fr, 3.2, 66, strum=.05), t0, .25, .55)
            tr.add(drum('triangle', 58, 'orchestra'), t0, .3, .4)
        else:
            tr.add(inst('contrabass', rf, BAR * .95, 82), t0, 0, .75)
            for k in (1, 2): tr.add(chord('epiano', fr, Q * .9, 56 if k == 1 else 50, strum=.015), t0 + k * Q, .25, .5)
            tr.add(drum('triangle', 44, 'orchestra'), t0, .3, .3); tr.add(drum('jingle', 34), t0 + 2 * Q, -.3, .22)
        if mel:
            p = 0
            for note, ln in mel:
                g = .7 if lead == 'dulcimer' else .55
                tr.add(inst(lead, freq(note, shift), ln * Q * .95 + (1.8 if fin else 0), 90 if p == 0 else 78), t0 + p * Q, -.12, g)
                p += ln
        elif not fin:                                              # no melody: little dulcimer ripples
            for k, idx in enumerate([0, 1, 2, 1, 2, 0]): tr.add(inst('dulcimer', fr[idx] * 2, .5, 58), t0 + k * Q / 2, -.3, .35)
    return tr.buf

def iceplink(note='C6', g=1.0):
    f = freq(note); n = int(1.6*SR); t = tt(n)
    s = (np.sin(2*np.pi*f*t) + .5*np.sin(2*np.pi*f*2.01*t)*np.exp(-t/.25) + .25*np.sin(2*np.pi*f*3.98*t)*np.exp(-t/.08)) * np.exp(-t/.5)
    d = int(.05*SR); drop = np.sin(2*np.pi*np.cumsum(900 + 1600*tt(d)/.05)/SR) * np.exp(-tt(d)/.02) * .25   # the little drip before the note
    out = np.zeros(n + d); out[:d] += drop; out[d:] += s * np.minimum(t/.002, 1)
    return out * .3 * float(g)

def icegrow(length=1.8):
    n = int(length*SR); t = tt(n)
    env = np.sin(np.pi * np.clip(t/length, 0, 1)) ** 1.5
    s = band(rng.standard_normal(n), 5000, 12000) * .05
    for k, f in enumerate((2093, 2637, 3136, 3951)):
        s += np.sin(2*np.pi*f*(1 + .2*t/length)*t) * .02 * (.5 + .5*np.sin(2*np.pi*(3 + k)*t))
    return s * env

NAMED.update({'iceplink': iceplink, 'icegrow': icegrow})
