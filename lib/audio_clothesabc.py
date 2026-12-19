"""Music + sfx for learning video #41 Clothes ABC with Little Truck Toet (ep/learn41_clothes_abc.js).
Cosy little 'sewing room' swing in D, 4/4: an English CONCERTINA lead (new: two slightly beating free reeds, bellows swell), a felted
HARP GUITAR (new: soft plucks with a deep ringing low string) rocking underneath, and a quiet treadle sewing machine as percussion
(tick-a-tick, very soft). New sfx: 'zip' (zipper up), 'snip' (two scissor snips), 'cloth' (fabric flap), 'squeakyboot'."""
import numpy as np
from audio2 import *

def concertina(f, length):
    n = int(length*SR); t = tt(n); s = np.zeros(n)
    for d in (.9985, 1.0025):
        ph = 2*np.pi*f*d*t
        s += np.sin(ph) + .45*np.sin(2*ph) + .5*np.sin(3*ph) + .18*np.sin(4*ph) + .2*np.sin(5*ph) + .07*np.sin(7*ph)
    swell = .75 + .25*np.sin(np.pi*np.clip(t/length, 0, 1))
    return band(s, 150, 4200) * swell * np.minimum(t/.035, 1) * np.clip((length - t)/.09, 0, 1) * .115

def harp_gtr(f, length=1.4, low=False):
    n = int(length*SR); t = tt(n)
    s = sum(np.sin(2*np.pi*k*f*t)*np.exp(-t*((.9 if low else 1.8) + .9*k))/k**1.35 for k in range(1, 7))
    th = band(rng.standard_normal(n), 100, 500)*np.exp(-t/.012)*.2
    return (s + th) * np.minimum(t/.005, 1) * np.clip((length - t)/.12, 0, 1) * .34

def treadle(hi):
    n = int(.05*SR); t = tt(n)
    return (np.sin(2*np.pi*(1900 if hi else 1350)*t)*.5 + band(rng.standard_normal(n), 2000, 6000)*.5) * np.exp(-t/.007) * .16

def zip_(length=.7):
    n = int(length*SR); t = tt(n); rate = 45 + 60*t/length
    teeth = (np.sin(2*np.pi*np.cumsum(rate)/SR) > .6).astype(float)
    return band(rng.standard_normal(n)*teeth, 1500, 5200) * np.sin(np.pi*t/length)**.6 * .5

def snip():
    out = np.zeros(int(.6*SR))
    for d in (0, .26):
        n = int(.12*SR); t = tt(n); s = band(rng.standard_normal(n), 3000, 9000) * np.sin(np.pi*t/.12)**2 * .4
        s += np.sin(2*np.pi*3400*t)*np.exp(-np.maximum(t - .09, 0)/.01)*(t > .09)*.25
        i = int(d*SR); out[i:i+n] += s
    return out

def cloth(length=.5):
    n = int(length*SR); t = tt(n)
    return band(rng.standard_normal(n), 300, 2600) * np.sin(np.pi*t/length)**2 * (.6 + .4*np.sin(2*np.pi*9*t)) * .5

def squeakyboot():
    out = np.zeros(int(.6*SR))
    for d, f0 in ((0, 620), (.28, 700)):
        n = int(.16*SR); t = tt(n); f = f0*(1 + .5*t/.16); ph = 2*np.pi*np.cumsum(f)/SR
        i = int(d*SR); out[i:i+n] += (np.sin(ph) + .4*np.sin(3*ph))*np.sin(np.pi*t/.16)**1.5*.22
    return out

NAMED.update({'zip': zip_, 'snip': snip, 'cloth': cloth, 'squeakyboot': squeakyboot})

A = [[('F#4',3),('A4',1),('D5',3),('A4',1)], [('B4',3),('D5',1),('A4',4)], [('G4',3),('B4',1),('E5',3),('D5',1)], [('C#5',4),('A4',4)],
     [('F#4',3),('A4',1),('D5',3),('F#5',1)], [('E5',3),('D5',1),('B4',4)], [('A4',2),('B4',2),('C#5',2),('E5',2)], [('D5',6),('-',2)]]
AC = ['D','G','Em','A','D','G','A','D']
B = [[('B4',3),('C#5',1),('D5',4)], [('F#5',3),('E5',1),('D5',4)], [('G5',3),('F#5',1),('E5',2),('D5',2)], [('E5',4),('C#5',4)],
     [('D5',3),('B4',1),('G4',4)], [('A4',3),('F#4',1),('D5',4)], [('E5',2),('D5',2),('C#5',2),('B4',2)], [('D5',6),('-',2)]]
BC = ['Bm','D','Em','A','G','D','A','D']

def clothesabc_long(dur, shift=0):
    BEAT = .62; BAR = 4*BEAT; tr = Track(dur)
    sw = lambda k: (k//2)*BEAT + (BEAT*.62 if k % 2 else 0)
    CH = {'D': ('D2', ['D4','F#4','A4']), 'G': ('G1', ['D4','G4','B4']), 'Em': ('E2', ['E4','G4','B4']), 'A': ('A1', ['C#4','E4','A4']), 'Bm': ('B1', ['D4','F#4','B4'])}
    nb = int(dur // BAR); body = []; i = 0
    cyc = [(A, AC), (None, ['D','Bm','G','A']), (B, BC), (None, ['G','D','Em','A'])]
    while len(body) < nb - 4:
        m, c = cyc[i % 4]; body += list(zip(m if m else [None]*len(c), c)); i += 1
    song = [(None, 'D'), (None, 'A')] + body[:nb - 4] + [([('D5', 8)], 'D')]
    last = len(song) - 1
    for bi, (mel, ch) in enumerate(song):
        t0 = bi*BAR; root, tri = CH[ch]; rf = freq(root, shift); fr = [freq(nn, shift) for nn in tri]; fin = bi == last
        tr.add(harp_gtr(rf*2, 3.2 if fin else 2.2, True), t0, 0, .95)
        if not fin:
            tr.add(harp_gtr(rf*3, 1.4, True), t0 + 2*BEAT, 0, .6)
            for k, idx in zip((1, 2, 3, 5, 6, 7), (0, 1, 2, 1, 2, 1)): tr.add(harp_gtr(fr[idx], 1.0), t0 + sw(k), -.35, .5 if mel else .75)
            for k in range(8): tr.add(treadle(k % 4 == 0), t0 + sw(k), .45, .55 if k % 2 == 0 else .35)
        else:
            for k, f in enumerate(fr): tr.add(harp_gtr(f, 2.8), t0 + k*.14, -.3 + .3*k, .6)
        if mel:
            p = 0
            for note, ln in mel:
                if note != '-':
                    L = (sw(p + ln) if p + ln < 8 else BAR) - sw(p); tr.add(concertina(freq(note, shift), L*.95 + (1.6 if fin else 0)), t0 + sw(p), .12, .95)
                p += ln
    return tr.buf
