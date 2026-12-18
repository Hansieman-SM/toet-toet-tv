"""Music + sfx for learning video #40 "Can You Find It? Santa's Lost Things" (ep/learn40_santalost.js) – calm snowy Christmas night.
Slow rocking 4/4 in G, beat = .62 s – COR ANGLAIS lead (new: warm nasal double reed with a gentle swell), BOWED PSALTERY pad (new:
silvery, slowly bowed strings with a long ring), soft harp-like 'ice harp' arpeggio (new), pizzicato bass, a light sleigh-bell shake
on beat 4. New sfx: 'spot' (soft magic glow when a thing is found), 'jinglebell' (one round bell), 'puton' (woolly pat)."""
import numpy as np
from audio2 import *

def cor(f, length):
    n = int(length*SR); t = tt(n)
    vib = 1 + .0045*np.sin(2*np.pi*4.8*t)*np.clip((t - .25)/.4, 0, 1)
    ph = 2*np.pi*np.cumsum(f*vib)/SR
    s = .7*np.sin(ph) + .75*np.sin(2*ph) + .5*np.sin(3*ph) + .22*np.sin(4*ph) + .14*np.sin(5*ph) + .06*np.sin(6*ph)
    swell = .75 + .25*np.sin(np.pi*np.clip(t/length, 0, 1))
    env = np.minimum(t/.07, 1) * np.clip((length - t)/.12, 0, 1)
    return band(s, 150, 3200) * env * swell * .25

def psaltery(f, length):
    n = int(length*SR); t = tt(n)
    s = sum((1/k**1.5) * np.sin(2*np.pi*k*f*(1 + .0007*k)*t + k) for k in range(1, 7)) + .5*np.sin(2*np.pi*f*1.003*t)
    return s * np.minimum(t/.5, 1) * np.clip((length - t)/.7, 0, 1) * .10

def ice_harp(f, length=1.3):
    n = int(length*SR); t = tt(n)
    return (np.sin(2*np.pi*f*t)*np.exp(-t/.5) + .25*np.sin(2*np.pi*3*f*t)*np.exp(-t/.12)) * np.minimum(t/.004, 1) * .3

def spot(length=1.8):
    n = int(length*SR); t = tt(n); out = np.zeros(n)
    for k, nn in enumerate(['G5', 'B5', 'D6', 'G6']):
        st = k*.13; m = t >= st; td = t[m] - st
        out[m] += (np.sin(2*np.pi*freq(nn)*td) + .2*np.sin(2*np.pi*2.76*freq(nn)*td)*np.exp(-td/.1)) * np.exp(-td/.6) * np.minimum(td/.02, 1)
    return out * .25

def jinglebell(length=1.0):
    n = int(length*SR); t = tt(n); out = np.zeros(n)
    for st, g in ((0, 1), (.22, .7), (.44, .45)):
        m = t >= st; td = t[m] - st
        out[m] += g*sum(a*np.sin(2*np.pi*f*td)*np.exp(-td/d) for f, a, d in ((2350, 1, .22), (3540, .6, .16), (5210, .35, .1)))
    return out * .14

def puton(length=.4):
    n = int(length*SR); t = tt(n)
    return band(rng.standard_normal(n), 200, 1600) * (np.exp(-t/.05) + .7*np.exp(-np.maximum(t - .15, 0)/.05)*(t > .15)) * .35

NAMED.update({'spot': spot, 'jinglebell': jinglebell, 'puton': puton})

A = [[('D5',3),('E5',1),('G5',4)], [('B5',3),('A5',1),('G5',4)], [('C6',2),('B5',2),('A5',2),('G5',2)], [('A5',8)],
     [('D5',3),('E5',1),('G5',4)], [('B5',2),('C6',2),('D6',4)], [('C6',2),('A5',2),('B5',2),('F#5',2)], [('G5',8)]]
AC = ['G','Em','C','D','G','Bm','D','G']
B = [[('E5',4),('G5',2),('B5',2)], [('A5',6),('G5',2)], [('F#5',3),('G5',1),('A5',4)], [('B5',8)],
     [('C6',4),('B5',2),('A5',2)], [('G5',4),('D5',4)], [('E5',2),('G5',2),('F#5',2),('A5',2)], [('G5',8)]]
BC = ['Em','C','D','Bm','C','G','D','G']

def santalost_long(dur, shift=0):
    BEAT = .62; E = BEAT/2; BAR = 4*BEAT
    tr = Track(dur)
    CH = {'G': ('G1', ['G3','B3','D4']), 'Em': ('E1', ['G3','B3','E4']), 'C': ('C2', ['G3','C4','E4']), 'D': ('D2', ['F#3','A3','D4']), 'Bm': ('B1', ['F#3','B3','D4'])}
    nb = int(dur // BAR); body = []; i = 0
    cyc = [(A, AC), (None, ['G','C','Em','D','C','G','D','D']), (B, BC), (None, ['Em','C','G','D','Em','C','D','D'])]
    while len(body) < nb - 4:
        m, c = cyc[i % 4]; body += list(zip(m if m else [None]*8, c)); i += 1
    song = [(None,'G'),(None,'D')] + body[:nb - 4] + [([('G5',8)], 'G')]
    last = len(song) - 1
    for bi, (mel, ch) in enumerate(song):
        t0 = bi*BAR; root, tri = CH[ch]; rf = freq(root, shift); fr = [freq(nn, shift) for nn in tri]; fin = bi == last
        for k, f in enumerate(fr): tr.add(psaltery(f*2, BAR + .7 + (1.0 if fin else 0)), t0, -.4 + .4*k, .55)
        tr.add(pizz_bass(rf*2, 1.1), t0, 0, .75)
        if not fin:
            tr.add(pizz_bass(rf*3, .7), t0 + 2*BEAT, 0, .4)
            for k, idx in enumerate([0, 1, 2, 1, 0, 1, 2, 1]): tr.add(ice_harp(fr[idx]*(4 if mel is None else 2), 1.2), t0 + k*E, .35 - k*.09, .34 if mel else .42)
            if bi >= 2: tr.add(jingle(bi % 3), t0 + 3*BEAT, .4, .07)
        else:
            for k, f in enumerate(fr): tr.add(ice_harp(f*4, 2.5), t0 + k*.2, -.3 + k*.3, .5)
        if mel:
            p = 0
            for note, ln in mel:
                f = freq(note, shift); tr.add(cor(f, ln*E*1.02 + (1.2 if fin else .05)), t0 + p*E, -.05, .95); p += ln
    return tr.buf
