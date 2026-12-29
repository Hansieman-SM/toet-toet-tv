"""Music + sfx for learning video #51 "10 Little Electric Cars" (counting 1–10 with Little Truck Toet at a charging car park).
Bright, friendly 4/4 in D (eighth = .25 s): a CARILLON-like bell lead (new: struck bell with a minor-third hum partial and a long
shimmer), CLAVINET-like plucked keys (new: short, slightly nasal plucks on the off-beats), a BASS-CLARINET-like soft reedy bass
(new: odd harmonics, breathy attack) on beats 1 and 3, soft woodblock on 2 and 4 and a light shaker.
New sfx: 'plugin' (cable click + little rising whirr), 'charge:NOTE' (a soft rising three-note ripple while the battery fills)."""
import numpy as np
from audio2 import *

def carillon(f, length=1.6):
    n = int(length*SR); t = tt(n)
    parts = ((.5, .35, 1.6), (1, 1, 1.0), (1.19, .45, .7), (1.5, .3, .6), (2, .4, .5), (2.67, .15, .25))
    s = sum(a*np.sin(2*np.pi*f*r*t)*np.exp(-t/d) for r, a, d in parts)
    s += band(rng.standard_normal(n), 3000, 9000) * np.exp(-t/.004) * .2
    return s * np.minimum(t/.002, 1) * np.clip((length - t)/.1, 0, 1) * .12

def clav(f, length=.22):
    n = int(length*SR); t = tt(n); ph = 2*np.pi*f*t
    s = np.sin(ph) + .7*np.sin(2*ph) + .5*np.sin(3*ph) + .35*np.sin(4*ph) + .2*np.sin(6*ph)
    return s * np.minimum(t/.002, 1) * np.exp(-t/.09) * np.clip((length - t)/.03, 0, 1) * .05

def bassclar(f, length=.8):
    n = int(length*SR); t = tt(n); ph = 2*np.pi*f*t
    s = np.sin(ph) + .38*np.sin(3*ph) + .16*np.sin(5*ph) + .05*np.sin(7*ph)
    breath = band(rng.standard_normal(n), 400, 2000) * np.exp(-t/.05) * .1
    return (s + breath) * np.minimum(t/.03, 1) * np.exp(-t/.7) * np.clip((length - t)/.06, 0, 1) * .22

def wblock(hi=False):
    n = int(.12*SR); t = tt(n); f = 1100 if hi else 850
    return np.sin(2*np.pi*f*t) * np.exp(-t/.02) * .12

def shk():
    n = int(.1*SR); t = tt(n)
    return band(rng.standard_normal(n), 5000, 11000) * np.minimum(t/.01, 1) * np.exp(-t/.03) * .04

def plugin():
    n = int(.9*SR); t = tt(n); out = np.zeros(n)
    m = int(.05*SR); tk = tt(m); out[:m] += (np.sin(2*np.pi*2200*tk) + band(rng.standard_normal(m), 2000, 8000)) * np.exp(-tk/.006) * .4
    a = int(.15*SR); tk = tt(n - a)
    out[a:] += np.sin(2*np.pi*np.cumsum(300 + 500*tk/(.75))/SR) * np.minimum(tk/.05, 1) * np.clip((.75 - tk)/.15, 0, 1) * .08
    return out

def charge(note='A5'):
    f = freq(note); n = int(1.6*SR); out = np.zeros(n)
    for k, r in enumerate((1, 1.25, 1.5, 2)):
        a = int(k*.18*SR); m = n - a; tk = tt(m)
        out[a:] += np.sin(2*np.pi*f*r*tk) * np.exp(-tk/.25) * np.minimum(tk/.005, 1) * (.25 + .05*k)
    return out * .5

NAMED.update({'plugin': plugin, 'charge': charge})

A = [[('A5',2),('F#5',2),('D5',2),('F#5',2)], [('G5',2),('B5',2),('A5',4)], [('F#5',2),('A5',2),('D6',2),('C#6',2)], [('B5',6),('-',2)],
     [('G5',2),('B5',2),('E6',2),('D6',2)], [('C#6',2),('A5',2),('F#5',4)], [('E5',2),('F#5',2),('G5',2),('C#6',2)], [('D6',6),('-',2)]]
AC = ['D','G','D','Em','G','D','A','D']
B = [[('F#5',2),('G5',2),('A5',4)], [('B5',2),('A5',2),('G5',4)], [('E5',2),('F#5',2),('G5',2),('B5',2)], [('A5',6),('-',2)],
     [('D6',2),('C#6',2),('B5',2),('A5',2)], [('G5',2),('B5',2),('A5',4)], [('F#5',2),('E5',2),('C#5',2),('E5',2)], [('D5',6),('-',2)]]
BC = ['D','G','Em','A','Bm','G','A','D']

def cars_long(dur, shift=0):
    E = .25; BAR = 8*E; tr = Track(dur)
    CH = {'D': ('D2', ['D4','F#4','A4','D5']), 'G': ('G1', ['D4','G4','B4','D5']), 'Em': ('E2', ['E4','G4','B4','E5']),
          'A': ('A1', ['E4','A4','C#5','E5']), 'Bm': ('B1', ['D4','F#4','B4','D5'])}
    nb = int(dur // BAR); body = []; i = 0
    cyc = [(A, AC), (None, ['D','Bm','G','A']), (B, BC), (A, AC), (None, ['G','A','D','D'])]
    while len(body) < nb - 3:
        m, c = cyc[i % len(cyc)]; body += list(zip(m if m else [None]*len(c), c)); i += 1
    song = [(None, 'D'), (None, 'A')] + body[:nb - 3] + [([('D6', 8)], 'D')]
    last = len(song) - 1
    for bi, (mel, ch) in enumerate(song):
        t0 = bi*BAR; root, ar = CH[ch]; rf = freq(root, shift); fr = [freq(nn, shift) for nn in ar]; fin = bi == last
        tr.add(bassclar(rf, 2.4 if fin else .9), t0, 0, .9)
        if not fin:
            tr.add(bassclar(rf*1.5, .9), t0 + 4*E, 0, .7)
            for k in (2, 6): tr.add(wblock(k == 6), t0 + k*E, .25, 1)
            for k in range(8): tr.add(shk(), t0 + k*E, .35, 1 if k % 2 else .6)
            for k in (1, 3, 5, 7):
                for f in fr[1:4]: tr.add(clav(f), t0 + k*E, -.3, .7 if mel else 1.0)
        else:
            for k, f in enumerate(fr): tr.add(carillon(f, 3.0), t0 + k*.12, -.3 + .2*k, .6)
        if mel:
            p = 0
            for note, ln in mel:
                if note != '-': tr.add(carillon(freq(note, shift), max(1.2, ln*E + .6) + (1.6 if fin else 0)), t0 + p*E, .1, .95)
                p += ln
    return tr.buf
