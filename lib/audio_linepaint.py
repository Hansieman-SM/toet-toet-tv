"""Music + sfx for "Lina the Line Painter" (Toet's Helper Friends, episode en35 – zebra crossing, counting 1–5, crossing safely).
Gentle, walking 4/4 in F (beat = .5 s): a BAWU-like free-reed flute lead (new: soft reedy tone with a light buzz and a slow
vibrato that blooms on long notes), a GUZHENG-like plucked zither (new: bright plucks with a little pitch bend, and a quick
upward glissando into every fourth bar), a plucked upright bass on beats 1 and 3, and a very soft brush snare on 2 and 4.
New sfx: 'paintspray' (a soft hiss of the spray head), 'armout' (the telescopic arm sliding out with little clicks),
'stripe:NOTE' (a bright two-note ping when a stripe is finished)."""
import numpy as np
from audio2 import *

def bawu(f, length):
    n = int(length*SR); t = tt(n)
    vib = 1 + .006*np.sin(2*np.pi*5.2*t) * np.clip((t - .25)/.4, 0, 1)
    ph = 2*np.pi*np.cumsum(f*vib)/SR
    s = np.sin(ph) + .32*np.sin(2*ph) + .16*np.sin(3*ph) + .05*np.sin(5*ph)
    reed = band(rng.standard_normal(n), 1500, 5000) * .04 * (1 + np.sin(ph))
    env = np.minimum(t/.06, 1) * np.clip((length - t)/.08, 0, 1) * (.85 + .15*np.exp(-t/.15))
    return (s + reed) * env * .16

def zheng(f, length=1.0, bend=0.0):
    n = int(length*SR); t = tt(n)
    fc = f * (1 + bend*np.clip(t/.12, 0, 1) * np.exp(-t/.6))
    ph = 2*np.pi*np.cumsum(fc)/SR
    s = sum(c*np.sin(h*ph)*np.exp(-t*(2.0 + h*1.3)) for h, c in ((1, 1), (2, .45), (3, .28), (4, .12), (6, .05)))
    s += band(rng.standard_normal(n), 2500, 8000) * np.exp(-t/.004) * .15
    return s * np.minimum(t/.002, 1) * np.clip((length - t)/.08, 0, 1) * .14

def upright(f, length=.5):
    n = int(length*SR); t = tt(n)
    s = np.sin(2*np.pi*f*t) + .4*np.sin(4*np.pi*f*t)*np.exp(-t/.1) + .15*np.sin(6*np.pi*f*t)*np.exp(-t/.05)
    return s * np.minimum(t/.005, 1) * np.exp(-t/.4) * np.clip((length - t)/.05, 0, 1) * .3

def brush(accent=False):
    n = int(.25*SR); t = tt(n)
    return band(rng.standard_normal(n), 1500, 7000) * np.minimum(t/.02, 1) * np.exp(-t/.07) * (.07 if accent else .045)

def paintspray(length=3.0):
    n = int(length*SR); t = tt(n)
    env = np.minimum(t/.15, 1) * np.clip((length - t)/.3, 0, 1)
    hiss = band(rng.standard_normal(n), 3000, 11000) * (.8 + .2*np.sin(2*np.pi*7*t)) * .18
    return hiss * env

def armout(length=1.3):
    n = int(length*SR); t = tt(n); out = band(rng.standard_normal(n), 600, 2400) * np.minimum(t/.1, 1) * np.clip((length - t)/.2, 0, 1) * .05
    for d in (.15, .5, .85, 1.15):
        a = int(d*SR); m = min(int(.05*SR), n - a); tk = tt(m)
        out[a:a+m] += np.sin(2*np.pi*1800*tk) * np.exp(-tk/.008) * .25
    return out

def stripe(note='C6'):
    f = freq(note); n = int(1.3*SR); t = tt(n); out = np.zeros(n)
    for d, mul in ((0, 1.0), (.12, 1.5)):
        a = int(d*SR); m = n - a; tk = tt(m)
        out[a:] += (np.sin(2*np.pi*f*mul*tk) + .3*np.sin(2*np.pi*f*mul*3*tk)*np.exp(-tk/.08)) * np.exp(-tk/.4) * np.minimum(tk/.002, 1)
    return out * .35

NAMED.update({'paintspray': paintspray, 'armout': armout, 'stripe': stripe})

# bar = 8 eighths (4/4, eighth = .25 s)
A = [[('C5',2),('F5',2),('A5',3),('G5',1)], [('F5',2),('D5',2),('C5',4)], [('D5',2),('E5',2),('F5',2),('G5',2)], [('A5',6),('-',2)],
     [('A5',2),('C6',2),('A#5',2),('A5',2)], [('G5',3),('F5',1),('D5',4)], [('E5',2),('G5',2),('C6',2),('E5',2)], [('F5',6),('-',2)]]
AC = ['F','A#','Gm','F','F','Gm','C','F']
B = [[('F5',2),('A5',2),('C6',4)], [('D6',2),('C6',2),('A#5',4)], [('A5',2),('A#5',2),('C6',2),('A5',2)], [('G5',6),('-',2)],
     [('A#5',2),('A5',2),('G5',2),('F5',2)], [('E5',3),('F5',1),('G5',4)], [('A5',2),('G5',2),('E5',2),('C5',2)], [('F5',6),('-',2)]]
BC = ['F','Dm','F','C','A#','C','C','F']

def linepaint_long(dur, shift=0):
    E = .25; BAR = 8*E; tr = Track(dur)
    CH = {'F': ('F2', ['F4','A4','C5','F5']), 'A#': ('A#1', ['F4','A#4','D5','F5']), 'Gm': ('G2', ['G4','A#4','D5','G5']),
          'C': ('C2', ['E4','G4','C5','E5']), 'Dm': ('D2', ['F4','A4','D5','F5'])}
    nb = int(dur // BAR); body = []; i = 0
    cyc = [(A, AC), (None, ['F','Dm','A#','C']), (B, BC), (A, AC), (None, ['Dm','A#','C','F'])]
    while len(body) < nb - 3:
        m, c = cyc[i % len(cyc)]; body += list(zip(m if m else [None]*len(c), c)); i += 1
    song = [(None, 'F'), (None, 'C')] + body[:nb - 3] + [([('F5', 8)], 'F')]
    last = len(song) - 1
    for bi, (mel, ch) in enumerate(song):
        t0 = bi*BAR; root, ar = CH[ch]; rf = freq(root, shift); fr = [freq(nn, shift) for nn in ar]; fin = bi == last
        tr.add(upright(rf, 2.5 if fin else .9), t0, 0, .9)
        if not fin:
            tr.add(upright(rf*1.5, .9), t0 + 4*E, 0, .7)
            for k in (2, 6): tr.add(brush(k == 6), t0 + k*E, .2, 1)
            if bi % 4 == 3:          # a quick upward glissando into the next bar
                for k, f in enumerate([fr[0], fr[1], fr[2], fr[3], fr[1]*2]): tr.add(zheng(f, .7), t0 + 6*E + k*.09, -.35, .5)
            pat = (0, 1, 2, 3, 2, 1) if mel else (0, 2, 3, 1, 3, 2)
            for k, idx in enumerate(pat): tr.add(zheng(fr[idx], 1.0, .01 if k == 0 else 0), t0 + (k*E if k < 4 else (4 + (k - 4)*2)*E) + (0 if k < 4 else 0), -.3, .55 if mel else .75)
        else:
            for k, f in enumerate(fr): tr.add(zheng(f, 2.8), t0 + k*.1, -.3 + .2*k, .7)
        if mel:
            p = 0
            for note, ln in mel:
                if note != '-': tr.add(bawu(freq(note, shift), ln*E*.95 + (1.6 if fin else .05)), t0 + p*E, .15, .95)
                p += ln
    return tr.buf
