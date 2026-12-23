"""Music + sfx for the episode The Big Four – Present Shapes (ep/en32_shapes.js), Christmas Eve on the snowy savanna.
Lilting 6/8 in F major: bouzouki-like double-course plucked lead (new: two slightly detuned strings per note, bright metallic attack,
quick decay), crotales (new: small tuned antique cymbals, long shimmering ring) on phrase starts, soft bowed-string pad,
round plucked bass. New sfx: boxclunk (a cardboard box set down), crinkle (wrapping paper)."""
import numpy as np
from audio2 import *

def bouzouki(f, length):
    n = int(length*SR); t = tt(n); s = np.zeros(n)
    for det in (1.0, 1.0035):
        ph = 2*np.pi*f*det*t
        s += sum(a*np.sin(k*ph)*np.exp(-t*(1.6 + k*1.3)) for k, a in ((1, 1), (2, .6), (3, .42), (4, .25), (6, .12)))
    s += band(rng.standard_normal(n), 2500, 7000) * np.exp(-t/.004) * .15
    env = np.minimum(t/.003, 1) * np.clip((length - t)/.08, 0, 1)
    return s * env * .2

def crotale(f, length=3.0):
    n = int(length*SR); t = tt(n)
    s = np.sin(2*np.pi*f*t)*np.exp(-t/1.4) + .35*np.sin(2*np.pi*f*2.76*t)*np.exp(-t/.5) + .15*np.sin(2*np.pi*f*5.4*t)*np.exp(-t/.2)
    return s * np.minimum(t/.002, 1) * .12

def bow_pad(freqs, length):
    n = int(length*SR); t = tt(n)
    env = np.minimum(t/.5, 1) * np.clip((length - t)/.6, 0, 1)
    s = sum(np.sin(2*np.pi*f*t*(1 + .002*np.sin(2*np.pi*4.5*t + k))) + .3*np.sin(4*np.pi*f*t) for k, f in enumerate(freqs)) / len(freqs)
    return s * env * .09

def pluck_bass(f, length=.7):
    n = int(length*SR); t = tt(n)
    return (np.sin(2*np.pi*f*t) + .3*np.sin(4*np.pi*f*t)*np.exp(-t/.1)) * np.minimum(t/.005, 1) * np.exp(-t/.3) * .6

def boxclunk(length=.5):
    n = int(length*SR); t = tt(n)
    thud = np.sin(2*np.pi*(140 + 60*np.exp(-t/.02))*t) * np.exp(-t/.06)
    card = band(rng.standard_normal(n), 300, 1800) * np.exp(-t/.04) * .5
    return (thud + card) * .55

def crinkle(length=.8):
    n = int(length*SR); out = np.zeros(n)
    for k in range(14):
        m = int(.025*SR); tm = tt(m)
        s = band(rng.standard_normal(m), 3000, 9000) * np.exp(-tm/.006) * rng.uniform(.2, .5)
        i = int(rng.uniform(0, length - .03)*SR); out[i:i+m] += s
    return out

NAMED.update({'boxclunk': boxclunk, 'crinkle': crinkle})

# 6/8: 6 eighths per bar
ST_A = [[('C5',2),('F5',1),('A5',2),('G5',1)], [('F5',3),('C5',3)], [('D5',2),('F5',1),('A#5',2),('A5',1)], [('G5',6)],
        [('A5',2),('C6',1),('A5',2),('F5',1)], [('G5',2),('A5',1),('A#5',3)], [('A5',2),('G5',1),('E5',2),('G5',1)], [('F5',6)]]
ST_ACH = ['F','F','A#','C','F','Gm','C','F']
ST_B = [[('A5',2),('A#5',1),('C6',3)], [('D6',2),('C6',1),('A5',3)], [('A#5',2),('A5',1),('G5',3)], [('A5',2),('G5',1),('F5',3)],
        [('E5',2),('F5',1),('G5',3)], [('A5',2),('A#5',1),('C6',3)], [('A#5',2),('A5',1),('G5',2),('E5',1)], [('F5',6)]]
ST_BCH = ['F','Dm','A#','F','C','F','C','F']

def shapetree_long(dur, shift=0):
    E = .25; BAR = 6*E
    tr = Track(dur)
    CH = {'F': ('F1', ['F3','A3','C4']), 'A#': ('A#1', ['F3','A#3','D4']), 'C': ('C2', ['E3','G3','C4']),
          'Gm': ('G1', ['G3','A#3','D4']), 'Dm': ('D2', ['F3','A3','D4'])}
    nb = int(dur // BAR); body = []; i = 0
    cyc = [(ST_A, ST_ACH), ([None]*8, ST_ACH), (ST_B, ST_BCH), ([None]*8, ST_BCH)]
    while len(body) < nb - 3:
        m, c = cyc[i % 4]; body += list(zip(m, c)); i += 1
    song = [(None, 'F'), (None, 'C')] + body[:nb - 3] + [([('F5', 6)], 'F')]
    last = len(song) - 1
    for bi, (mel, ch) in enumerate(song):
        t0 = bi*BAR; root, tri = CH[ch]; fin = bi == last
        fr = [freq(nn, shift) for nn in tri]; rf = freq(root, shift)
        tr.add(pluck_bass(rf*2, .8 if not fin else 2.5), t0, -.1, .9)
        if not fin: tr.add(pluck_bass(rf*3, .6), t0 + 3*E, -.1, .6)
        tr.add(bow_pad([f*2 for f in fr], BAR + .5 if not fin else 3.0), t0, -.3, .9 if mel else 1.2)
        # off-beat plucked chord taps when the lead rests, quieter under the melody
        if not fin:
            for b in (1, 2, 4, 5):
                for k, f in enumerate(fr): tr.add(bouzouki(f*2, .3), t0 + b*E + k*.008, .35, .3 if mel else .55)
        if bi % 8 == 2 or fin: tr.add(crotale(freq('C7', shift) if not fin else freq('F7', shift)), t0, .4, 1.0)
        if mel:
            p = 0
            for note, ln in mel:
                if note != '-':
                    L = ln*E + (2.2 if fin else .3)
                    tr.add(bouzouki(freq(note, shift), L), t0 + p*E, .1, 1.0)
                p += ln
    return tr.buf
