"""Music + sfx for "Who Goes First?" (The Big Four, episode en30 – five friends wait in line for one little sled).
Merry little 6/8 tune in G (dotted beat = .72 s): a small steam CALLIOPE (new: breathy toy steam-whistles with a tiny pitch
scoop) carries the tune, a JAW HARP (new: buzzing drone whose overtone 'wah' jumps up and down) bounces underneath, pizzicato
bass on 1 and 4, soft brushes. New sfx: 'sledrun' (runners hissing over the snow), 'whee' (happy slide up and down)."""
import numpy as np
from audio2 import *

def calliope(f, length):
    n = int(length*SR); t = tt(n)
    fc = f*(1 - .03*np.exp(-t/.02)) * (1 + .004*np.sin(2*np.pi*6.2*t)*np.clip((t - .15)/.2, 0, 1))
    ph = 2*np.pi*np.cumsum(fc)/SR
    s = np.sin(ph) + .10*np.sin(2*ph) + .16*np.sin(3*ph) + .03*np.sin(5*ph)
    steam = band(rng.standard_normal(n), f*1.5, min(f*5, 9000)) * (.05 + .22*np.exp(-t/.03))
    return (s + steam) * np.minimum(t/.018, 1) * np.clip((length - t)/.07, 0, 1) * .25

def jaw_harp(f, length, hi):
    n = int(length*SR); t = tt(n)
    centre = (7 if hi else 4) + (3 if hi else 2)*np.exp(-t/.12)      # the 'wah': an overtone that moves
    s = np.zeros(n)
    for k in range(1, 16): s += np.sin(2*np.pi*k*f*t) * np.exp(-((k - centre)/1.6)**2) * .8 + (.25*np.sin(2*np.pi*k*f*t) if k < 3 else 0)
    return s * np.exp(-t/.28) * np.minimum(t/.004, 1) * np.clip((length - t)/.05, 0, 1) * .22

def sledrun(length=2.3):
    n = int(length*SR); t = tt(n); s = rng.standard_normal(n); out = np.zeros(n)
    for a in range(0, n, 4410):
        b = min(n, a + 4410); k = np.sin(np.pi*a/n); out[a:b] = band(s[a:b], 900 + 1500*k, 3200 + 3500*k)
    return out * np.sin(np.pi*t/length)**1.2 * (.85 + .15*np.sin(2*np.pi*11*t)) * .4

def whee(length=1.5):
    n = int(length*SR); t = tt(n); k = t/length
    f = 520 + 620*np.sin(np.pi*np.minimum(k*1.15, 1))
    ph = 2*np.pi*np.cumsum(f*(1 + .012*np.sin(2*np.pi*7*t)))/SR
    return (np.sin(ph) + .25*np.sin(2*ph)) * np.sin(np.pi*k)**.7 * .3

NAMED.update({'sledrun': sledrun, 'whee': whee})

# bar = 6 eighths
A = [[('D5',2),('G5',1),('B5',2),('G5',1)], [('A5',2),('F#5',1),('D5',3)], [('E5',2),('G5',1),('C6',2),('B5',1)], [('A5',3),('D5',3)],
     [('D5',2),('G5',1),('B5',2),('D6',1)], [('C6',2),('A5',1),('E5',3)], [('D5',1),('E5',1),('F#5',1),('A5',2),('F#5',1)], [('G5',6)]]
AC = ['G','D','C','D','G','Am','D','G']
B = [[('B5',3),('D6',3)], [('C6',2),('B5',1),('A5',3)], [('A5',3),('C6',3)], [('B5',2),('A5',1),('G5',3)],
     [('E5',2),('G5',1),('E5',2),('G5',1)], [('F#5',2),('A5',1),('D6',3)], [('C6',1),('B5',1),('A5',1),('F#5',2),('A5',1)], [('G5',6)]]
BC = ['G','Am','D','Em','C','D','D','G']

def whofirst_long(dur, shift=0):
    E = .24; BAR = 6*E; tr = Track(dur)
    CH = {'G': ('G2', ['D4','G4','B4']), 'D': ('D2', ['D4','F#4','A4']), 'C': ('C2', ['E4','G4','C5']), 'Am': ('A2', ['E4','A4','C5']), 'Em': ('E2', ['E4','G4','B4'])}
    nb = int(dur // BAR); body = []; i = 0
    cyc = [(A, AC), (None, ['G','C','G','D']), (B, BC), (A, AC), (None, ['Em','C','Am','D'])]
    while len(body) < nb - 4:
        m, c = cyc[i % len(cyc)]; body += list(zip(m if m else [None]*len(c), c)); i += 1
    song = [(None, 'G'), (None, 'D')] + body[:nb - 4] + [([('G5', 6)], 'G')]
    last = len(song) - 1
    for bi, (mel, ch) in enumerate(song):
        t0 = bi*BAR; root, tri = CH[ch]; rf = freq(root, shift); fr = [freq(nn, shift) for nn in tri]; fin = bi == last
        tr.add(pizz_bass(rf, 1.6 if fin else .7), t0, 0, .85)
        if not fin:
            tr.add(pizz_bass(rf*1.5, .6), t0 + 3*E, 0, .6)
            for k, hi in ((0, False), (2, True), (3, False), (5, True)): tr.add(jaw_harp(98*2**(shift/12) if ch in ('G','Em','C') else 110*2**(shift/12)*(4/3), .5, hi), t0 + k*E, .35, .42 if mel else .6)
            for k in (2, 5): tr.add(sr_brush(), t0 + k*E, -.2, .28)
            for k, f in zip((1, 2, 4, 5), (fr[0], fr[2], fr[1], fr[2])): tr.add(calliope(f, .16), t0 + k*E, -.4, .32)
        else:
            for k, f in enumerate(fr): tr.add(calliope(f*(1 if k else 2), 1.8), t0 + k*.06, -.3 + .3*k, .4)
        if mel:
            p = 0
            for note, ln in mel: tr.add(calliope(freq(note, shift), ln*E*.92 + (1.0 if fin else 0)), t0 + p*E, .08, .85); p += ln
    return tr.buf
