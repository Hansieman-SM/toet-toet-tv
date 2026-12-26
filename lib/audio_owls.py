"""Music + sfx for learning video #48 10 Little Owls with The Big Four (ep/learn48_owls.js).
A slow, hushed 4/4 dusk song in B-flat (beat = .5 s): a FUJARA-like overtone flute (new: low breathy flute whose tone leans on its
2nd and 3rd overtones, slow swell, a little air), BANDURA-like plucked strings (new: bright treble strings with a soft resonant
ring, gentle arpeggios on the off-beats), soft WING-BRUSH swishes (new) on beats 2 and 4, and a quiet bowed low-string drone.
New sfx: 'owlhoot:NOTE[:gain]' (a round two-part 'hoo-hoo' on a pitch), 'flap:SECONDS' (slow soft wing beats)."""
import numpy as np
from audio2 import *

def fujara(f, length):
    n = int(length*SR); t = tt(n)
    sw = np.minimum(t/.18, 1) * np.clip((length - t)/.2, 0, 1) * (1 + .12*np.sin(np.pi*np.clip(t/length, 0, 1)))
    vib = 1 + .004*np.sin(2*np.pi*4.4*t)*np.minimum(t/.5, 1)
    ph = 2*np.pi*f*np.cumsum(vib)/SR
    s = .7*np.sin(ph) + .55*np.sin(2*ph) + .32*np.sin(3*ph) + .1*np.sin(4*ph)
    air = band(rng.standard_normal(n), f*1.2, f*5) * (.07 + .05*np.exp(-t/.15))
    return (s + air) * sw * .17

def bandura(f, length=1.4):
    n = int(length*SR); t = tt(n)
    s = sum(a*np.sin(2*np.pi*f*k*t)*np.exp(-t*(1.6 + k*1.1)) for k, a in ((1, 1), (2, .45), (3, .22), (4, .1)))
    ring = np.sin(2*np.pi*f*2.003*t)*np.exp(-t/.9)*.12           # sympathetic shimmer
    s += band(rng.standard_normal(n), 2500, 7000)*np.exp(-t/.003)*.15
    return (s + ring) * np.minimum(t/.002, 1) * np.clip((length - t)/.1, 0, 1) * .14

def wingbrush():
    n = int(.32*SR); t = tt(n)
    return band(rng.standard_normal(n), 600, 3500) * np.sin(np.pi*t/.32)**2 * .05

def lowdrone(f, length):
    n = int(length*SR); t = tt(n)
    s = np.sin(2*np.pi*f*t) + .35*np.sin(2*np.pi*2*f*t) + .12*np.sin(2*np.pi*3*f*t)
    return s * (1 + .05*np.sin(2*np.pi*.4*t)) * np.minimum(t/.5, 1) * np.clip((length - t)/.5, 0, 1) * .085

def owlhoot(note='F5', g=1.0):
    f0 = freq(note) if isinstance(note, str) else float(note)
    f0 = f0 / 2 if f0 > 700 else f0                       # keep the hoot round and low-ish
    out = np.zeros(int(1.1*SR))
    for d, ln, df in ((0, .32, 1.0), (.42, .52, .97)):
        n = int(ln*SR); t = tt(n); fc = f0*df*(1 + .03*np.sin(np.pi*t/ln))
        ph = 2*np.pi*np.cumsum(fc)/SR
        s = np.sin(ph) + .18*np.sin(2*ph) + band(rng.standard_normal(n), f0*.8, f0*3)*.05
        s *= np.sin(np.pi*t/ln)**1.4; i = int(d*SR); out[i:i+n] += s
    return out * .32 * g

def flap(length=2.2):
    n = int(length*SR); out = np.zeros(n)
    k = 0
    while k*.42 < length - .3:
        a = int(k*.42*SR); m = min(int(.28*SR), n - a); t = tt(m)
        out[a:a+m] += band(rng.standard_normal(m), 250, 1800) * np.sin(np.pi*t/.28)**2 * (.16 - .02*(k % 2))
        k += 1
    return out * np.clip((length - tt(n))/.3, 0, 1)

NAMED.update({'owlhoot': owlhoot, 'flap': flap})

# bars of 4 beats; melody (note, beats)
A = [[('F5',2),('D5',1),('F5',1)], [('G5',2),('F5',2)], [('D#5',1),('D5',1),('C5',2)], [('D5',4)],
     [('A#5',2),('A5',1),('G5',1)], [('F5',2),('D5',2)], [('D#5',1),('C5',1),('D5',1),('C5',1)], [('A#4',4)]]
AC = ['A#','D#','F','A#','Gm','A#','F','A#']
B = [[('D6',2),('C6',2)], [('A#5',2),('G5',2)], [('A5',1),('A#5',1),('C6',2)], [('F5',4)],
     [('G5',2),('F5',1),('D#5',1)], [('D5',2),('F5',2)], [('D#5',2),('C5',2)], [('A#4',4)]]
BC = ['A#','D#','F','F','D#','A#','F','A#']

def owls_long(dur, shift=0):
    BEAT = .5; BAR = 4*BEAT; tr = Track(dur)
    CH = {'A#': ('A#1', ['D5','F5','A#5']), 'D#': ('D#2', ['D#5','G5','A#5']), 'F': ('F1', ['C5','F5','A5']), 'Gm': ('G1', ['D5','G5','A#5'])}
    nb = int(dur // BAR); body = []; i = 0
    cyc = [(A, AC), (None, ['A#','Gm','D#','F']), (B, BC), (A, AC), (None, ['D#','F','A#','A#'])]
    while len(body) < nb - 3:
        m, c = cyc[i % len(cyc)]; body += list(zip(m if m else [None]*len(c), c)); i += 1
    song = [(None, 'A#'), (None, 'F')] + body[:nb - 3] + [([('A#4', 4)], 'A#')]
    last = len(song) - 1
    for bi, (mel, ch) in enumerate(song):
        t0 = bi*BAR; root, ar = CH[ch]; rf = freq(root, shift); fr = [freq(nn, shift) for nn in ar]; fin = bi == last
        tr.add(lowdrone(rf, BAR + (2.5 if fin else .4)), t0, 0, .8)
        if not fin:
            for k, idx in ((.5, 0), (1.5, 1), (2.5, 2), (3.5, 1)): tr.add(bandura(fr[idx], 1.2), t0 + k*BEAT, -.3, .6 if mel else .8)
            for k in (1, 3): tr.add(wingbrush(), t0 + k*BEAT, .3, .8)
        else:
            for k, f in enumerate(fr): tr.add(bandura(f, 2.6), t0 + k*.12, -.3 + .2*k, .7)
        if mel:
            p = 0
            for note, ln in mel: tr.add(fujara(freq(note, shift), ln*BEAT*.98 + (1.4 if fin else .15)), t0 + p*BEAT, .1, .9); p += ln
    return tr.buf
