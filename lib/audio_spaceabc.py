"""Music + sfx for learning video #38 Space ABC with The Big Four (ep/learn38_space_abc.js).
Calm 'starry night' tune in F, 4/4: theremin-like gliding sine lead (new), crystal-glass arpeggios (new FM 'crystal'),
slow-breathing nebula pad (new), soft felt sub bass + a quiet shaker of 'stardust' on the off-beats.
New sfx: sp_sparkle (falling star sparkle), sp_whoosh (soft blast-off swoosh), sp_beep (friendly satellite beep)."""
import numpy as np
from audio2 import *

def theremin(f_from, f, length):
    """Sine lead that glides from the previous note, gentle late vibrato."""
    n = int(length*SR); t = tt(n)
    g = min(.12, length*.3)
    fc = f + (f_from - f) * np.exp(-t/max(g/3, 1e-3)) if f_from else np.full(n, f)
    vib = 1 + .009*np.sin(2*np.pi*5.4*t) * np.clip((t - .18)/.4, 0, 1)
    ph = 2*np.pi*np.cumsum(fc*vib)/SR
    s = np.sin(ph) + .18*np.sin(2*ph) + .05*np.sin(3*ph)
    env = np.minimum(t/.07, 1) * np.clip((length - t)/.18, 0, 1)
    return s * env * .32

def crystal(f, length=1.6):
    """Glassy FM bell with a slow shimmer."""
    n = int(length*SR); t = tt(n)
    mod = np.sin(2*np.pi*f*3.5*t) * 1.6 * np.exp(-t/.25)
    s = np.sin(2*np.pi*f*t + mod) + .3*np.sin(2*np.pi*f*2.01*t)*np.exp(-t/.4)
    return s * np.exp(-t/(length*.45)) * np.minimum(t/.003, 1) * (1 + .15*np.sin(2*np.pi*3*t)) * .22

def nebula_pad(freqs, length):
    n = int(length*SR); t = tt(n); out = np.zeros(n)
    breath = .75 + .25*np.sin(2*np.pi*t/length - np.pi/2)
    for f in freqs:
        for d in (-.006, 0, .006):
            out += np.sin(2*np.pi*f*(1 + d)*t + d*300) * .7 + .15*np.sin(2*np.pi*3*f*(1 + d)*t)
    air = band(rng.standard_normal(n), 2500, 7000) * .02
    env = np.minimum(t/1.0, 1) * np.clip((length - t)/.8, 0, 1)
    return (out / (len(freqs)*3) * breath + air) * env * .42

def felt_sub(f, length):
    n = int(length*SR); t = tt(n)
    return (np.sin(2*np.pi*f*t) + .2*np.sin(2*np.pi*2*f*t)) * np.minimum(t/.02, 1) * np.exp(-t/.7) * .7

def stardust(length=.25):
    n = int(length*SR); t = tt(n)
    return band(rng.standard_normal(n), 5000, 11000) * np.sin(np.pi*t/length) ** 2 * .07

def sp_sparkle():
    out = np.zeros(int(1.3*SR))
    for k, nn in enumerate(['C7', 'A6', 'F6', 'D6', 'C6']):
        s = crystal(freq(nn), .9) * (1 - k*.12); i = int(k*.07*SR); out[i:i+len(s)] += s[:len(out)-i]
    return out * 1.4

def sp_whoosh(length=1.4):
    n = int(length*SR); t = tt(n)
    lo = 300 + 2500*(t/length)
    s = np.zeros(n); noise = rng.standard_normal(n)
    for a in range(0, n, 2205):   # sweep in small blocks
        b = min(n, a + 2205); s[a:b] = band(noise[a:b], lo[a], lo[a]*2.5)
    return s * np.sin(np.pi*t/length) * .35

def sp_beep():
    out = np.zeros(int(.6*SR))
    for d, nn in ((0, 'E6'), (.18, 'A6')):
        m = int(.12*SR); t = tt(m); s = np.sin(2*np.pi*freq(nn)*t) * np.sin(np.pi*t/.12) * .25
        i = int(d*SR); out[i:i+m] += s
    return out

NAMED.update({'sparkle': sp_sparkle, 'spwhoosh': sp_whoosh, 'spbeep': sp_beep})

SP_A = [[('C5',2),('F5',2),('A5',3),('G5',1)], [('F5',2),('E5',2),('D5',4)], [('D5',2),('G5',2),('A#5',3),('A5',1)], [('G5',6),('-',2)],
        [('A5',2),('C6',2),('A5',2),('F5',2)], [('G5',3),('A5',1),('G5',2),('E5',2)], [('F5',2),('A5',2),('G5',2),('E5',2)], [('F5',6),('-',2)]]
SP_ACH = ['F','Dm','Gm','C','F','C','Bb','F']
SP_B = [[('A5',3),('G5',1),('F5',4)], [('D6',3),('C6',1),('A5',4)], [('A#5',2),('A5',2),('G5',2),('F5',2)], [('E5',6),('-',2)],
        [('F5',2),('G5',2),('A5',2),('C6',2)], [('D6',4),('C6',4)], [('A#5',2),('A5',2),('G5',2),('E5',2)], [('F5',6),('-',2)]]
SP_BCH = ['F','Bb','Gm','C','Dm','Bb','C','F']
SP_C = [None]*8
SP_CCH = ['Dm','Bb','F','C','Dm','Bb','C','C']

def spaceabc_long(dur, shift=0):
    BEAT = .6; E = BEAT/2; BAR = 4*BEAT
    tr = Track(dur)
    CH = {'F': ('F2', ['F4','A4','C5']), 'Dm': ('D2', ['D4','F4','A4']), 'Gm': ('G2', ['D4','G4','A#4']), 'C': ('C2', ['C4','E4','G4']),
          'Bb': ('A#1', ['D4','F4','A#4'])}
    nb = int(dur // BAR); body = []; i = 0
    cyc = [(SP_A, SP_ACH), (SP_C, SP_CCH), (SP_B, SP_BCH), (SP_C, SP_CCH)]
    while len(body) < nb - 3:
        m, c = cyc[i % 4]; body += list(zip(m, c)); i += 1
    song = [(None, 'F'), (None, 'C')] + body[:nb - 3] + [([('F5', 8)], 'F')]
    last = len(song) - 1; prev = None
    for bi, (mel, ch) in enumerate(song):
        t0 = bi*BAR; root, tri = CH[ch]; fin = bi == last
        fr = [freq(nn, shift) for nn in tri]; rf = freq(root, shift)
        tr.add(nebula_pad(fr, BAR + (2.5 if fin else .9)), t0, 0, .9)
        tr.add(felt_sub(rf*2, 1.4 if not fin else 3.0), t0, 0, .8)
        if not fin:
            tr.add(felt_sub(rf*3, 1.0), t0 + 2*BEAT, 0, .5)
            for k, idx in enumerate([0, 1, 2, 1, 2, 1, 0, 2]):   # crystal arpeggio, rising up an octave
                tr.add(crystal(fr[idx]*2, 1.4), t0 + k*E, -.45 + .9*(k % 4)/3, .55 if mel else .8)
            if bi >= 2:
                for k in range(4): tr.add(stardust(), t0 + (k + .5)*BEAT, .4, 1.0)
        else:
            for k, f in enumerate(fr + [fr[0]*2]): tr.add(crystal(f*2, 3.0), t0 + k*.12, -.3 + k*.2, .7)
        if mel:
            p = 0
            for note, ln in mel:
                if note != '-':
                    f = freq(note, shift); L = ln*E + (2.4 if fin else .15)
                    tr.add(theremin(prev, f, L), t0 + p*E, .1, 1.0); prev = f
                p += ln
        else:
            prev = None
    return tr.buf
