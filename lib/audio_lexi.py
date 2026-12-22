"""Music + sfx for "Lexi the Lift Truck" (Toet's Helper Friends, episode en31 – the Christmas lights on the village square).
Warm, gently swaying 4/4 tune in F (beat = .5 s): a BANDONEON-like lead (new: two free reeds an octave apart, dark and round, with a
slow bellows swell and a soft 'breath' at each new note) sings the tune, a HANG drum (new: steel handpan tones – a fundamental with
an octave and a twelfth, soft thumb attack, long shimmering ring with a slow beat) plays the broken chords, pizzicato bass on 1 and 3,
quiet brushes on 2 and 4. New sfx: 'bulbclick' (a bulb twists into its socket), 'boomhum' (the electric lift arm hums up/down),
'lightson' (a soft rising shimmer when the lights switch on)."""
import numpy as np
from audio2 import *

def bandoneon(f, length):
    n = int(length*SR); t = tt(n)
    sw = np.minimum(t/.09, 1) * (.82 + .18*np.sin(np.pi*np.clip(t/max(length, .2), 0, 1))) * np.clip((length - t)/.08, 0, 1)
    vib = 1 + .0025*np.sin(2*np.pi*4.6*t)*np.clip((t - .25)/.3, 0, 1)
    s = np.zeros(n)
    for mul, g, det in ((1, 1.0, 1.0), (2, .45, 1.0016)):      # two reeds an octave apart, the upper one a hair sharp
        ph = 2*np.pi*np.cumsum(f*mul*det*vib)/SR
        s += g*(np.sin(ph) + .42*np.sin(2*ph) + .26*np.sin(3*ph) + .12*np.sin(4*ph) + .05*np.sin(5*ph))
    s = band(s, 40, min(3200, f*7))
    breath = band(rng.standard_normal(n), 400, 2400) * .05 * np.exp(-t/.06)
    return (s*.5 + breath) * sw * .22

def hang(f, length=1.8):
    n = int(length*SR); t = tt(n)
    s = (np.sin(2*np.pi*f*t) + .5*np.sin(2*np.pi*2.003*f*t)*np.exp(-t/.7) + .28*np.sin(2*np.pi*2.997*f*t)*np.exp(-t/.45)
         + .12*np.sin(2*np.pi*f*1.004*t))
    thump = np.sin(2*np.pi*f*.5*t) * np.exp(-t/.05) * .3
    return (s + thump) * np.minimum(t/.006, 1) * np.exp(-t/.9) * np.clip((length - t)/.2, 0, 1) * .2

def bulbclick():
    n = int(.25*SR); t = tt(n); s = np.zeros(n)
    for k, d in enumerate((0, .045, .09)):                  # three tiny twists: tk-tk-tik
        a = int(d*SR); m = n - a; tk = tt(m)
        s[a:] += band(rng.standard_normal(m), 2500 + 900*k, 7000) * np.exp(-tk/.008) * (.5 + .25*k)
    s += np.sin(2*np.pi*1760*t) * np.exp(-np.maximum(t - .09, 0)/.05) * (t > .09) * .12
    return s * .6

def boomhum(length=2.0):
    n = int(length*SR); t = tt(n); k = t/length
    f = 140 + 60*k
    ph = 2*np.pi*np.cumsum(f)/SR
    s = np.sin(ph) + .3*np.sin(2*ph) + .12*np.sin(3*ph)
    whine = np.sin(2*np.pi*np.cumsum(f*6)/SR) * .05
    return (s + whine) * np.sin(np.pi*k)**.6 * .1

def lightson(length=2.4):
    n = int(length*SR); t = tt(n); out = np.zeros(n)
    notes = ['F5', 'A5', 'C6', 'F6', 'A6', 'C7']
    for i, nn in enumerate(notes):
        a = int(i*.13*SR); m = n - a; tk = tt(m); f = freq(nn)
        out[a:] += (np.sin(2*np.pi*f*tk) + .3*np.sin(2*np.pi*2.01*f*tk)) * np.exp(-tk/.6) * np.minimum(tk/.004, 1) * .12
    out += band(rng.standard_normal(n), 5000, 12000) * np.sin(np.pi*t/length) * .025
    return out

NAMED.update({'bulbclick': bulbclick, 'boomhum': boomhum, 'lightson': lightson})

# bar = 8 eighths (4/4)
A = [[('C5',2),('F5',2),('A5',3),('G5',1)], [('F5',2),('E5',2),('D5',2),('C5',2)], [('D5',2),('F5',2),('A#5',3),('A5',1)], [('G5',6),('C5',2)],
     [('C5',2),('F5',2),('A5',2),('C6',2)], [('D6',3),('C6',1),('A#5',2),('A5',2)], [('G5',2),('A5',2),('A#5',2),('E5',2)], [('F5',8)]]
AC = ['F','C','A#','C','F','Dm','C','F']
B = [[('A5',3),('A#5',1),('C6',4)], [('A#5',2),('A5',2),('G5',4)], [('G5',3),('A5',1),('A#5',4)], [('A5',2),('G5',2),('F5',4)],
     [('D5',2),('F5',2),('A5',2),('D6',2)], [('C6',4),('A5',2),('F5',2)], [('E5',2),('G5',2),('C6',2),('A#5',2)], [('A5',6),('C5',2)]]
BC = ['F','C','A#','F','Dm','F','C','F']

def lexi_long(dur, shift=0):
    E = .25; BAR = 8*E; tr = Track(dur)
    CH = {'F': ('F2', ['F4','A4','C5','F5']), 'C': ('C2', ['E4','G4','C5','E5']), 'A#': ('A#1', ['D4','F4','A#4','D5']),
          'Dm': ('D2', ['D4','F4','A4','D5']), 'Gm': ('G2', ['D4','G4','A#4','D5'])}
    nb = int(dur // BAR); body = []; i = 0
    cyc = [(A, AC), (None, ['F','Dm','A#','C']), (B, BC), (A, AC), (None, ['Dm','A#','Gm','C'])]
    while len(body) < nb - 3:
        m, c = cyc[i % len(cyc)]; body += list(zip(m if m else [None]*len(c), c)); i += 1
    song = [(None, 'F'), (None, 'C')] + body[:nb - 3] + [([('F5', 8)], 'F')]
    last = len(song) - 1
    for bi, (mel, ch) in enumerate(song):
        t0 = bi*BAR; root, ar = CH[ch]; rf = freq(root, shift); fr = [freq(nn, shift) for nn in ar]; fin = bi == last
        tr.add(pizz_bass(rf, 2.0 if fin else .8), t0, 0, .8)
        if not fin:
            tr.add(pizz_bass(rf*1.5, .7), t0 + 4*E, 0, .55)
            for k in (2, 6): tr.add(sr_brush(), t0 + k*E, -.25, .25)
            for k, idx in zip((0, 1, 3, 4, 5, 7), (0, 2, 1, 3, 2, 1)): tr.add(hang(fr[idx], 1.6), t0 + k*E, .35 - .1*(k % 3), .42 if mel else .6)
        else:
            for k, f in enumerate(fr): tr.add(hang(f, 3.0), t0 + k*.09, -.3 + .2*k, .55)
        if mel:
            p = 0
            for note, ln in mel: tr.add(bandoneon(freq(note, shift), ln*E*.94 + (1.2 if fin else 0)), t0 + p*E, -.1, .9); p += ln
    return tr.buf
