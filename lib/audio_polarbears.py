"""Music + sfx for learning video #39 10 Little Polar Bears with Little Truck Toet (ep/learn39_polarbears.js).
Gentle 3/4 'paddle waltz' in A major: warm hollow-body jazz-guitar lead (new: soft thumb pluck, rounded low-passed tone, a tiny slide
into some notes), tuned water-glass chords on beats 2 and 3 (new: struck glass with a slow wobble), a soft brushed frame-drum pulse on
beat 1 (new), pizzicato bass. New sfx: shake (a little fur shake – fluttering noise), paddle (three soft paddle splashes)."""
import numpy as np
from audio2 import *

def jazz_gtr(f_from, f, length):
    n = int(length*SR); t = tt(n)
    fc = np.full(n, f)
    if f_from and abs(f_from/f - 1) < .13:   # tiny slide into close notes
        fc = f + (f_from - f) * np.exp(-t/.025)
    ph = 2*np.pi*np.cumsum(fc)/SR
    s = sum(a*np.sin(k*ph)*np.exp(-t*(1.1 + k*.8)) for k, a in ((1, 1), (2, .55), (3, .28), (4, .12), (5, .06)))
    s += band(rng.standard_normal(n), 1500, 4000) * np.exp(-t/.006) * .08
    env = np.minimum(t/.006, 1) * np.clip((length - t)/.12, 0, 1)
    return s * env * .38

def water_glass(f, length=1.4):
    n = int(length*SR); t = tt(n)
    wob = 1 + .004*np.sin(2*np.pi*3.2*t)
    s = np.sin(2*np.pi*f*wob*t)*np.exp(-t/.9) + .3*np.sin(2*np.pi*f*2.32*t)*np.exp(-t/.25) + .1*np.sin(2*np.pi*f*4.1*t)*np.exp(-t/.08)
    return s * np.minimum(t/.003, 1) * .18

def frame_drum(length=.6):
    n = int(length*SR); t = tt(n)
    thump = np.sin(2*np.pi*(70 + 40*np.exp(-t/.03))*t) * np.exp(-t/.18)
    brush = band(rng.standard_normal(n), 2000, 7000) * np.exp(-t/.09) * .25
    return (thump + brush) * .5

def brush_swish(length=.3):
    n = int(length*SR); t = tt(n)
    return band(rng.standard_normal(n), 2500, 8000) * np.sin(np.pi*t/length)**2 * .06

def pb_pizz(f, length=.8):
    n = int(length*SR); t = tt(n)
    return (np.sin(2*np.pi*f*t) + .3*np.sin(4*np.pi*f*t)*np.exp(-t/.08)) * np.minimum(t/.004, 1) * np.exp(-t/.35) * .6

def pb_shake(length=.9):
    n = int(length*SR); t = tt(n)
    flutter = .5 + .5*np.sin(2*np.pi*(16 + 6*t)*t)
    s = band(rng.standard_normal(n), 350, 3200) * flutter * np.sin(np.pi*t/length)**1.5
    drops = np.zeros(n)
    for k in range(6):
        i = int(rng.uniform(.1, .8)*SR); m = int(.04*SR); tm = tt(m)
        drops[i:i+m] += np.sin(2*np.pi*rng.uniform(1200, 2400)*(1 + 3*tm)*tm) * np.exp(-tm/.01) * .5
    return (s*.35 + drops*.3)

def pb_paddle(length=1.6):
    n = int(length*SR); out = np.zeros(n)
    for k in range(3):
        m = int(.28*SR); tm = tt(m); s = band(rng.standard_normal(m), 400, 2600) * np.exp(-tm/.07) * np.minimum(tm/.01, 1) * .45
        i = int(k*.45*SR); out[i:i+m] += s[:n-i]
    return out

NAMED.update({'shake': pb_shake, 'paddle': pb_paddle})

# 3/4: 6 eighths per bar
PB_A = [[('E5',2),('A5',2),('C#6',2)], [('B5',3),('A5',1),('F#5',2)], [('E5',2),('F#5',2),('A5',2)], [('B5',6)],
        [('C#6',2),('B5',2),('A5',2)], [('F#5',3),('E5',1),('D5',2)], [('E5',2),('G#5',2),('B5',2)], [('A5',6)]]
PB_ACH = ['A','F#m','D','E','A','D','E','A']
PB_B = [[('D6',3),('C#6',1),('B5',2)], [('A5',2),('F#5',4)], [('C#6',3),('B5',1),('A5',2)], [('E5',6)],
        [('F#5',2),('G#5',2),('A5',2)], [('B5',2),('D6',2),('C#6',2)], [('B5',2),('A5',2),('G#5',2)], [('A5',6)]]
PB_BCH = ['D','F#m','A','E','Bm','D','E','A']
PB_C = [None]*8
PB_CCH = ['F#m','D','A','E','F#m','D','E','E']

def polarbears_long(dur, shift=0):
    BEAT = .55; E = BEAT/2; BAR = 3*BEAT
    tr = Track(dur)
    CH = {'A': ('A1', ['A3','C#4','E4']), 'F#m': ('F#1', ['F#3','A3','C#4']), 'D': ('D2', ['F#3','A3','D4']), 'E': ('E1', ['E3','G#3','B3']),
          'Bm': ('B1', ['F#3','B3','D4'])}
    nb = int(dur // BAR); body = []; i = 0
    cyc = [(PB_A, PB_ACH), (PB_C, PB_CCH), (PB_B, PB_BCH), (PB_C, PB_CCH)]
    while len(body) < nb - 3:
        m, c = cyc[i % 4]; body += list(zip(m, c)); i += 1
    song = [(None, 'A'), (None, 'E')] + body[:nb - 3] + [([('A5', 6)], 'A')]
    last = len(song) - 1; prev = None
    for bi, (mel, ch) in enumerate(song):
        t0 = bi*BAR; root, tri = CH[ch]; fin = bi == last
        fr = [freq(nn, shift) for nn in tri]; rf = freq(root, shift)
        tr.add(pb_pizz(rf*2, 1.2 if not fin else 2.5), t0, -.1, .9)
        tr.add(frame_drum(), t0, 0, .55)
        if not fin:
            for b in (1, 2):
                for k, f in enumerate(fr): tr.add(water_glass(f*2, 1.0), t0 + b*BEAT + k*.012, -.4 + .4*k, .55 if mel else .75)
                tr.add(brush_swish(), t0 + b*BEAT, .3, 1.0)
        else:
            for k, f in enumerate(fr + [fr[0]*2]): tr.add(water_glass(f*2, 3.0), t0 + k*.14, -.3 + k*.2, .8)
        if mel:
            p = 0
            for note, ln in mel:
                if note != '-':
                    f = freq(note, shift); L = ln*E + (2.0 if fin else .35)
                    tr.add(jazz_gtr(prev, f, L), t0 + p*E, .12, 1.0); prev = f
                p += ln
        else:
            prev = None
    return tr.buf
