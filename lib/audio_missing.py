"""Music + sfx for "What's Missing?" (learning #52, memory game with Little Truck Toet at a puppet theatre).
SAMPLED instruments (lib/sfsynth.py, GeneralUser GS): a curious, light 'tiptoe' 4/4 in G at 100 bpm.
Lead: vibraphone (A part) answered by an oboe (B part) – new combination; pizzicato strings play little staccato chords on the
off-beats, fingered bass walks on the beats, woodblock on 2 + 4 and a soft brush hi-hat on the eighths. Mixing in audiolib.render().
New sfx: 'curtain' (a soft velvet swoosh with rings sliding along a rail) and 'popin:NOTE' (a cheerful little pop + marimba ping)."""
import numpy as np
from audio2 import *
from sfsynth import inst, chord, drum

def curtain():
    n = int(.9*SR); t = tt(n)
    sw = band(rng.standard_normal(n), 400, 3000) * np.sin(np.pi*np.clip(t/.9, 0, 1))**2 * .18
    for d in (.05, .2, .33, .45, .55):
        a = int(d*SR); m = min(int(.06*SR), n - a); tk = tt(m)
        sw[a:a+m] += np.sin(2*np.pi*2600*tk) * np.exp(-tk/.01) * .05
    return sw
def popin(note='G5'):
    n = int(.12*SR); t = tt(n); p = np.sin(2*np.pi*np.cumsum(500 + 900*np.exp(-t/.02))/SR) * np.exp(-t/.03) * .35
    m = inst('marimba', freq(note), .3, 92) * .8
    out = np.zeros(max(len(p), len(m))); out[:len(p)] += p; out[:len(m)] += m
    return out
NAMED.update({'curtain': curtain, 'popin': popin})

A = [[('D5',1),('-',1),('B4',1),('D5',1),('G5',2),('F#5',2)], [('E5',1),('-',1),('C5',1),('E5',1),('A5',4)],
     [('F#5',1),('G5',1),('A5',1),('F#5',1),('D5',2),('B4',2)], [('C5',2),('E5',2),('D5',4)]]
AC = ['G', 'C', 'D', 'Am']
B = [[('B5',3),('A5',1),('G5',2),('D5',2)], [('E5',2),('G5',2),('C6',4)], [('B5',2),('A5',2),('G5',2),('E5',2)], [('F#5',4),('A5',2),('D5',2)]]
BC = ['Em', 'C', 'G', 'D']
CH = {'G': ('G2', ['G3','B3','D4']), 'C': ('C2', ['C3','E3','G3']), 'D': ('D2', ['D3','F#3','A3']), 'Am': ('A2', ['A3','C4','E4']), 'Em': ('E2', ['E3','G3','B3'])}

def missing_long(dur, shift=0):
    E = 60 / 100 / 2; BAR = 8 * E; tr = Track(dur)
    nb = int(dur // BAR); song = []; parts = [(A, AC, 'vibraphone'), (B, BC, 'oboe'), (None, AC, None), (A, AC, 'vibraphone')]
    i = 0
    while len(song) < nb - 1:
        m, c, lead = parts[i % len(parts)]
        song += [(m[k] if m else None, c[k], lead) for k in range(len(c))]; i += 1
    song = song[:nb - 1] + [([('G5', 8)], 'G', 'vibraphone')]
    last = len(song) - 1
    for bi, (mel, ch, lead) in enumerate(song):
        t0 = bi * BAR; root, tri = CH[ch]; rf = freq(root, shift); fr = [freq(n, shift + 12) for n in tri]; fin = bi == last
        if fin:
            tr.add(inst('fingerbass', rf, 3.0, 90), t0, 0, .85)
            tr.add(chord('pizzicato', fr, 1.0, 80, strum=.02), t0, .3, .6)
        else:
            walk = [rf, rf * 1.26, rf * 1.5, rf * 1.26]
            for b, f in enumerate(walk): tr.add(inst('fingerbass', f, .5, 88 if b == 0 else 74), t0 + b * 2 * E, 0, .85)
            for k in (1, 3, 5, 7): tr.add(chord('pizzicato', fr, .25, 70 if k % 4 == 1 else 62), t0 + k * E, .3, .5)
            for k in (2, 6): tr.add(drum('woodhi', 54), t0 + k * E, -.25, .35)
            for k in range(8): tr.add(drum('hat', 30 if k % 2 else 40, 'brush'), t0 + k * E, .3, .25)
        if mel:
            p = 0
            for note, ln in mel:
                if note != '-':
                    tr.add(inst(lead, freq(note, shift), ln * E * .9 + (2.0 if fin else 0), 92 if p % 4 == 0 else 80), t0 + p * E, -.12, .8 if lead == 'vibraphone' else .62)
                p += ln
        elif not fin:
            for k, idx in enumerate([0, 1, 2, 1]): tr.add(inst('celesta', fr[idx] * 2, .4, 66), t0 + k * 2 * E + E, -.3, .45)
    return tr.buf
