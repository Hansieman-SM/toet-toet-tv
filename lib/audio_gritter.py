"""Music + sfx for "Gus the Gritter" (Toet's Helper Friends, episode en33 – icy road, full and empty).
Bouncy, friendly 2/4 in G (beat = .4 s, bar = 4 eighths of .2 s): a CUATRO-like lead (new: small four-course guitar, nylon-ish
pluck with a quick double-strike strum on long notes), an MBIRA-like thumb piano (new: bright tine tones with a soft bottle-cap
buzz) on the off-beats, a SOUSAPHONE-like round brass bass (new) on the beats, and a soft seed shaker.
New sfx: 'sandblow' (the blower whoosh with a patter of sand), 'icecreak' (a tiny crackle of ice), 'hopperthud' (a soft hollow
thump of the sand hopper)."""
import numpy as np
from audio2 import *

def cuatro(f, length):
    n = int(length*SR); t = tt(n); s = np.zeros(n)
    strikes = (0, .028) if length > .35 else (0,)
    for k0, d in enumerate(strikes):
        a = int(d*SR); m = n - a; tk = tt(m)
        for det in (1.0, 2.0015):                      # re-entrant course: a string and its octave
            ph = 2*np.pi*f*det*tk
            g = 1 if det == 1 else .35
            s[a:] += g*sum(c*np.sin(h*ph)*np.exp(-tk*(2.2 + h*1.6)) for h, c in ((1, 1), (2, .5), (3, .3), (4, .14)))
        s[a:] *= 1 if k0 == 0 else 1
    s += band(rng.standard_normal(n), 1800, 6000) * np.exp(-t/.005) * .12
    return s * np.minimum(t/.003, 1) * np.clip((length - t)/.06, 0, 1) * .19

def mbira(f, length=1.2):
    n = int(length*SR); t = tt(n)
    s = np.sin(2*np.pi*f*t)*np.exp(-t/.55) + .25*np.sin(2*np.pi*f*3.02*t)*np.exp(-t/.12) + .1*np.sin(2*np.pi*f*5.1*t)*np.exp(-t/.05)
    buzz = band(rng.standard_normal(n), 3000, 9000) * np.exp(-t/.09) * (1 + np.sin(2*np.pi*f*t)) * .05
    return (s + buzz) * np.minimum(t/.002, 1) * np.clip((length - t)/.1, 0, 1) * .13

def sousa(f, length=.36):
    n = int(length*SR); t = tt(n)
    env = np.minimum(t/.03, 1) * np.exp(-t/.35) * np.clip((length - t)/.05, 0, 1)
    bright = .5 + .5*np.exp(-t/.08)
    ph = 2*np.pi*f*t
    s = np.sin(ph) + .55*bright*np.sin(2*ph) + .3*bright*np.sin(3*ph) + .12*bright*np.sin(4*ph)
    return s * env * .26

def shaker():
    n = int(.12*SR); t = tt(n)
    return band(rng.standard_normal(n), 4000, 11000) * np.minimum(t/.015, 1) * np.exp(-t/.035) * .06

def sandblow(length=2.8):
    n = int(length*SR); t = tt(n); k = t/length
    env = np.minimum(t/.25, 1) * np.clip((length - t)/.4, 0, 1)
    air = band(rng.standard_normal(n), 300, 2600) * (.6 + .4*np.sin(np.pi*k)) * .22
    out = air * env
    for i in range(70):                                 # little grains of sand landing
        a = int((.35 + rng.random()*(length - .6))*SR); m = min(int(.02*SR), n - a)
        if m > 0: out[a:a+m] += band(rng.standard_normal(m), 3000, 9000) * np.exp(-tt(m)/.003) * (.08 + .05*rng.random())
    return out

def icecreak(length=.6):
    n = int(length*SR); out = np.zeros(n)
    for i, d in enumerate((0, .07, .12, .21, .3)):
        a = int(d*SR); m = n - a; tk = tt(m)
        out[a:] += (np.sin(2*np.pi*(2400 - 300*i)*tk) * .4 + band(rng.standard_normal(m), 2000, 8000)) * np.exp(-tk/.01) * (.35 - .05*i)
    return out * .6

def hopperthud(length=.5):
    n = int(length*SR); t = tt(n)
    body = np.sin(2*np.pi*np.cumsum(110 + 50*np.exp(-t/.03))/SR) * np.exp(-t/.12)
    ring = np.sin(2*np.pi*420*t) * np.exp(-t/.08) * .2
    return (body + ring + band(rng.standard_normal(n), 200, 1200) * np.exp(-t/.02) * .3) * .5

NAMED.update({'sandblow': sandblow, 'icecreak': icecreak, 'hopperthud': hopperthud})

# bar = 4 eighths (2/4)
A = [[('D5',1),('G5',1),('B5',1),('G5',1)], [('A5',2),('F#5',2)], [('E5',1),('G5',1),('C6',1),('B5',1)], [('A5',4)],
     [('D5',1),('G5',1),('B5',1),('D6',1)], [('C6',1),('B5',1),('A5',2)], [('G5',1),('A5',1),('B5',1),('F#5',1)], [('G5',4)]]
AC = ['G','D','C','D','G','Am','D','G']
B = [[('B5',2),('C6',1),('D6',1)], [('E6',2),('D6',2)], [('C6',1),('B5',1),('A5',1),('C6',1)], [('B5',4)],
     [('A5',1),('B5',1),('C6',1),('A5',1)], [('B5',2),('G5',2)], [('A5',1),('G5',1),('F#5',1),('A5',1)], [('G5',4)]]
BC = ['G','C','Am','G','D','G','D','G']

def gritter_long(dur, shift=0):
    E = .2; BAR = 4*E; tr = Track(dur)
    CH = {'G': ('G1', ['G4','B4','D5','G5']), 'D': ('D2', ['F#4','A4','D5','F#5']), 'C': ('C2', ['E4','G4','C5','E5']),
          'Am': ('A1', ['E4','A4','C5','E5']), 'Em': ('E2', ['E4','G4','B4','E5'])}
    nb = int(dur // BAR); body = []; i = 0
    cyc = [(A, AC), (None, ['G','Em','C','D']), (B, BC), (A, AC), (None, ['C','D','G','G'])]
    while len(body) < nb - 3:
        m, c = cyc[i % len(cyc)]; body += list(zip(m if m else [None]*len(c), c)); i += 1
    song = [(None, 'G'), (None, 'D')] + body[:nb - 3] + [([('G5', 4)], 'G')]
    last = len(song) - 1
    for bi, (mel, ch) in enumerate(song):
        t0 = bi*BAR; root, ar = CH[ch]; rf = freq(root, shift); fr = [freq(nn, shift) for nn in ar]; fin = bi == last
        tr.add(sousa(rf, 1.6 if fin else .34), t0, 0, .8)
        if not fin:
            tr.add(sousa(rf*1.5, .3), t0 + 2*E, 0, .6)
            for k in range(4): tr.add(shaker(), t0 + k*E, .3, .3 if k % 2 else .18)
            for k, idx in zip((1, 3), (bi % 2 + 1, 3 - bi % 2)): tr.add(mbira(fr[idx], 1.0), t0 + k*E, -.3, .5 if mel else .7)
        else:
            for k, f in enumerate(fr): tr.add(mbira(f, 2.5), t0 + k*.08, -.3 + .2*k, .6)
        if mel:
            p = 0
            for note, ln in mel: tr.add(cuatro(freq(note, shift), ln*E*.96 + (1.4 if fin else .25)), t0 + p*E, .1, .95); p += ln
    return tr.buf
