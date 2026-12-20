"""Music + sfx for learning video #42 10 Little Elves with The Big Four (ep/learn42_elves.js).
A pottering 4/4 'elf march' in D (about 100 bpm): a soft little HURDY-GURDY (new: rosined-wheel tone over a quiet drone, a tiny grace
note before long notes) carries the tune, plucked CIMBALOM-like strings (new: two quick hammer taps per chord) answer on the off-beats,
a wooden-clog tap (new) on 2 and 4, pizzicato bass. New sfx: 'elfbell:NOTE' (a small brass hand bell, rung twice), 'trot' (quick
little felt-shoe steps), 'door' (round wooden door: creak + knock)."""
import numpy as np
from audio2 import *

def gurdy(f, length, grace=0):
    n = int(length*SR); t = tt(n)
    fc = np.full(n, float(f))
    if grace: fc[:int(.06*SR)] = f * 2**(2/12)
    ph = 2*np.pi*np.cumsum(fc*(1 + .003*np.sin(2*np.pi*5.2*t)*np.clip((t - .12)/.2, 0, 1)))/SR
    s = sum(a*np.sin(k*ph + k*.4) for k, a in ((1, 1), (2, .42), (3, .3), (4, .14), (5, .09), (6, .04)))
    wheel = 1 + .07*np.sin(2*np.pi*6.6*t)                         # the turning wheel
    return s * wheel * np.minimum(t/.035, 1) * np.clip((length - t)/.06, 0, 1) * .24

def drone(f, length):
    n = int(length*SR); t = tt(n)
    s = np.sin(2*np.pi*f*t) + .4*np.sin(2*np.pi*f*1.5*t) + .18*np.sin(2*np.pi*f*2*t)
    return s * (1 + .08*np.sin(2*np.pi*6.6*t)) * np.minimum(t/.1, 1) * np.clip((length - t)/.12, 0, 1) * .12

def hammer(f, length=.9):
    n = int(length*SR); out = np.zeros(n)
    for d, g in ((0, 1), (.055, .6)):
        m = n - int(d*SR); t = tt(m)
        s = sum(a*np.sin(2*np.pi*f*k*(1 + .0006*k*k)*t)*np.exp(-t*(2.2 + k*1.3)) for k, a in ((1, 1), (2, .5), (3, .3), (4, .16)))
        out[n-m:] += s * np.minimum(t/.002, 1) * g
    return out * np.clip((length - tt(n))/.05, 0, 1) * .22

def clog(hi=False):
    n = int(.14*SR); t = tt(n); f = 880 if hi else 640
    return (np.sin(2*np.pi*f*t)*np.exp(-t/.018) + .5*np.sin(2*np.pi*f*1.83*t)*np.exp(-t/.01)) * .35

def el_pizz(f, length=.6):
    n = int(length*SR); t = tt(n)
    return (np.sin(2*np.pi*f*t) + .35*np.sin(4*np.pi*f*t)*np.exp(-t/.07)) * np.minimum(t/.004, 1) * np.exp(-t/.28) * .6

def elfbell(note='D6', twice=1.0):
    f = freq(note); n = int(1.9*SR); out = np.zeros(n)
    for d, g in ((0, 1), (.2, .55)) if twice else ((0, 1),):
        m = n - int(d*SR); t = tt(m)
        out[n-m:] += g*(np.sin(2*np.pi*f*t)*np.exp(-t/.7) + .45*np.sin(2*np.pi*f*2.004*t)*np.exp(-t/.4) + .22*np.sin(2*np.pi*f*3.01*t)*np.exp(-t/.16) + .1*np.sin(2*np.pi*f*5.2*t)*np.exp(-t/.05))*np.minimum(t/.002, 1)
    return out * np.clip((1.9 - tt(n))/.2, 0, 1) * .7

def trot(length=2.0):
    n = int(length*SR); out = np.zeros(n); k = 0; p = .02
    while p < length - .1:
        m = int(.07*SR); t = tt(m); i = int(p*SR)
        out[i:i+m] += (np.sin(2*np.pi*(210 + 40*(k % 2))*t)*np.exp(-t/.016) + band(rng.standard_normal(m), 500, 2500)*np.exp(-t/.012)*.4) * .5
        p += .14; k += 1
    return out

def door(length=.7):
    n = int(length*SR); t = tt(n)
    fr = 260 + 160*t/length
    cr = np.sign(np.sin(2*np.pi*np.cumsum(fr*.12)/SR)) * np.sin(2*np.pi*np.cumsum(fr)/SR) * np.sin(np.pi*np.minimum(t/.4, 1))**2 * .12
    kn = np.sin(2*np.pi*170*t)*np.exp(-t/.04)*.5
    return cr + kn

NAMED.update({'elfbell': elfbell, 'trot': trot, 'door': door})

# bar = 8 eighths
A = [[('D5',2),('F#5',1),('A5',1),('B5',2),('A5',2)], [('G5',2),('E5',2),('A5',4)], [('F#5',1),('G5',1),('A5',2),('D6',2),('B5',2)], [('A5',3),('F#5',1),('E5',4)],
     [('D5',2),('F#5',1),('A5',1),('B5',2),('D6',2)], [('C#6',2),('B5',1),('A5',1),('G5',4)], [('F#5',2),('A5',2),('E5',2),('C#5',2)], [('D5',6),('-',2)]]
AC = ['D','A','D','A','D','G','A','D']
B = [[('B5',3),('A5',1),('G5',2),('B5',2)], [('A5',2),('F#5',2),('D5',4)], [('E5',1),('F#5',1),('G5',2),('B5',2),('G5',2)], [('A5',6),('-',2)],
     [('B5',2),('D6',2),('C#6',1),('B5',1),('G5',2)], [('F#5',2),('A5',2),('D6',4)], [('E5',2),('G5',2),('F#5',1),('E5',1),('C#5',2)], [('D5',6),('-',2)]]
BC = ['G','D','Em','A','G','D','A','D']

def elves_long(dur, shift=0):
    E = .3; BAR = 8*E; tr = Track(dur)
    CH = {'D': ('D2', 'A2', ['D4','F#4','A4']), 'A': ('A2', 'E2', ['C#4','E4','A4']), 'G': ('G2', 'D2', ['D4','G4','B4']), 'Em': ('E2', 'B2', ['E4','G4','B4']), 'Bm': ('B2', 'F#2', ['D4','F#4','B4'])}
    nb = int(dur // BAR); body = []; i = 0
    cyc = [(A, AC), (None, ['Bm','G','D','A']), (B, BC), (None, ['D','G','Em','A'])]
    while len(body) < nb - 4:
        m, c = cyc[i % 4]; body += list(zip(m if m else [None]*len(c), c)); i += 1
    song = [(None, 'D'), (None, 'A')] + body[:nb - 4] + [([('D5', 8)], 'D')]
    last = len(song) - 1
    for bi, (mel, ch) in enumerate(song):
        t0 = bi*BAR; r1, r2, tri = CH[ch]; fr = [freq(nn, shift) for nn in tri]; fin = bi == last
        tr.add(el_pizz(freq(r1, shift), 1.4 if fin else .6), t0, 0, .8)
        if fin:
            for k, f in enumerate(fr + [fr[0]*2]): tr.add(hammer(f, 2.4), t0 + k*.1, -.3 + k*.2, .7)
        else:
            tr.add(el_pizz(freq(r2, shift)), t0 + 4*E, 0, .65)
            for k in (2, 6): tr.add(clog(k == 6), t0 + k*E, .3, .3)
            for k in (1, 3, 5, 7): tr.add(hammer(fr[(k//2) % 3]*(2 if not mel and k in (3, 7) else 1), .8), t0 + k*E, -.35, .5 if mel else .8)
            if not mel: tr.add(hammer(fr[2]*2, .9), t0 + 4*E, .35, .45)
        if mel:
            tr.add(drone(freq('D3', shift) if ch in ('D', 'G', 'Bm') else freq('A2', shift), BAR), t0, 0, .4)
            p = 0
            for note, ln in mel:
                if note != '-': tr.add(gurdy(freq(note, shift), ln*E*.95 + (1.6 if fin else 0), ln >= 4), t0 + p*E, .1, .62)
                p += ln
    return tr.buf
