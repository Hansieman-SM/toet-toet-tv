"""Music + sfx for "Loud or Quiet?" (The Big Four, episode en36 – New Year's Eve, loud and quiet, a sleeping chick).
SAMPLED instruments (lib/sfsynth.py, GeneralUser GS): a gentle 3/4 lullaby-waltz in E-flat (written D# here), ~92 bpm (quarter).
Lead: celesta in the A part, clarinet in the B part (new combination); harp arpeggios on every beat; pizzicato strings as bass
(root on 1, fifth on 3); soft triangle on bar 1 of every phrase and a brush-kit swish on beats 2+3. No master here – audiolib.render().
New sfx: 'softbell:NOTE' (a small sampled tubular/handbell ting) and 'partyhorn' (a cheerful but short kazoo-ish party horn)."""
import numpy as np
from audio2 import *
from sfsynth import inst, chord, drum

def softbell(note='A6'):
    f = freq(note); return inst('glockenspiel', f, .4, 70, release=1.4) * .9 + inst('tubularbells', f / 2, .4, 50, release=1.4) * .25
def partyhorn():
    n = int(1.1*SR); t = tt(n); f = 520 * (1 + .03*np.sin(2*np.pi*7*t)) * (1 - .04*np.clip((t - .8)/.3, 0, 1))
    ph = 2*np.pi*np.cumsum(f)/SR
    s = sum(np.sin(k*ph) * (1/k**1.1) for k in range(1, 10))
    buzz = band(rng.standard_normal(n), 900, 3500) * .08
    return (s * .26 + buzz) * np.minimum(t/.04, 1) * np.clip((1.1 - t)/.2, 0, 1)
NAMED.update({'softbell': softbell, 'partyhorn': partyhorn})

# bar = 6 eighths (3/4)
A = [[('A#4',2),('D#5',2),('G5',2)], [('F5',3),('D#5',1),('C5',2)], [('G#4',2),('C5',2),('D#5',2)], [('D5',6)],
     [('A#4',2),('D#5',2),('A#5',2)], [('G#5',3),('G5',1),('F5',2)], [('D#5',2),('G5',2),('F5',2)], [('D#5',6)]]
AC = ['D#', 'Cm', 'G#', 'A#', 'D#', 'G#', 'A#', 'D#']
B = [[('G5',3),('G#5',1),('A#5',2)], [('C6',4),('A#5',2)], [('G#5',2),('G5',2),('F5',2)], [('G5',6)],
     [('F5',3),('G5',1),('G#5',2)], [('A#5',4),('G5',2)], [('F5',2),('D#5',2),('D5',2)], [('D#5',6)]]
BC = ['Cm', 'G#', 'Fm', 'D#', 'A#', 'Gm', 'A#', 'D#']
CH = {'D#': ('D#2', ['D#3','G3','A#3']), 'Cm': ('C2', ['C3','D#3','G3']), 'G#': ('G#1', ['G#2','C3','D#3']),
      'A#': ('A#1', ['A#2','D3','F3']), 'Fm': ('F2', ['F3','G#3','C4']), 'Gm': ('G2', ['G3','A#3','D4'])}

def newyear_long(dur, shift=0):
    Q = 60 / 92; E = Q / 2; BAR = 3 * Q; tr = Track(dur)
    nb = int(dur // BAR); song = []; parts = [(A, AC, 'celesta'), (B, BC, 'clarinet'), (None, AC, None), (A, AC, 'celesta'), (B, BC, 'clarinet')]
    i = 0
    while len(song) < nb - 1:
        m, c, lead = parts[i % len(parts)]
        song += [(m[k] if m else None, c[k], lead, k) for k in range(len(c))]; i += 1
    song = song[:nb - 1] + [([('D#5', 6)], 'D#', 'celesta', 0)]
    last = len(song) - 1
    for bi, (mel, ch, lead, k8) in enumerate(song):
        t0 = bi * BAR; root, tri = CH[ch]; rf = freq(root, shift); fr = [freq(n, shift + 12) for n in tri]; fin = bi == last
        tr.add(inst('pizzicato', rf, .6, 88), t0, 0, .8)
        if fin:
            tr.add(chord('harp', fr + [fr[0] * 2], 3.0, 70, strum=.06), t0, .25, .8)
            tr.add(drum('opentriangle', 50, 'orchestra'), t0, -.3, .35)
        else:
            tr.add(inst('pizzicato', rf * 1.5, .5, 72), t0 + 2 * Q, 0, .6)
            for b in range(3):                                         # harp: low note on 1, broken chord on 2 and 3
                notes = [fr[0]] if b == 0 else [fr[1], fr[2]]
                for j, f in enumerate(notes): tr.add(inst('harp', f, .9, 64 - 6 * b), t0 + b * Q + j * E, .3, .55)
            for b in (1, 2): tr.add(drum('snare', 34, 'brush'), t0 + b * Q, .2, .3)
            if k8 == 0: tr.add(drum('opentriangle', 42, 'orchestra'), t0, -.35, .3)
        if mel:
            p = 0
            for note, ln in mel:
                f = freq(note, shift)
                tr.add(inst(lead, f, ln * E * .95 + (2.0 if fin else 0), 90 if p == 0 else 78), t0 + p * E, -.1, .85 if lead == 'celesta' else .7)
                p += ln
        elif not fin:                                                  # no melody: a soft music-box answer
            for k, idx in enumerate([2, 1, 0]): tr.add(inst('musicbox', fr[idx] * 4, .5, 64), t0 + k * Q, -.25, .45)
    return tr.buf
