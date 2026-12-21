"""Music + sfx for learning video #43 "Can You Find It? Where Is Kiki?" (ep/learn43_whereiskiki.js) – snowy garden hide-and-seek.
A sneaky-soft 'tiptoe' 4/4 in F (beat .5 s): an ERHU-like bowed lead (new: two-string fiddle tone with a soft slide into each note
and a gentle vibrato), SLIT-DRUM tocks (new: hollow wooden log tones on the off-beats, tiptoe feeling), soft felt-hammer 'felt harp'
chords on beat 1 and 3 (new: muted dulcimer-like strings), upright pizzicato bass walking on 1 and 3. Sneaky staccato bars alternate
with smoother bowed bars. New sfx: 'peekaboo' (a rising slide whistle + little bell when Kiki is found)."""
import numpy as np
from audio2 import *

def erhu(f, length, slide=True):
    n = int(length*SR); t = tt(n)
    fc = f * (1 - (.035*np.exp(-t/.06) if slide else 0)) * (1 + .006*np.sin(2*np.pi*5.6*t)*np.clip((t - .18)/.25, 0, 1))
    ph = 2*np.pi*np.cumsum(fc)/SR
    s = sum(a*np.sin(k*ph + .3*k) for k, a in ((1, 1), (2, .55), (3, .42), (4, .2), (5, .12), (6, .07), (7, .03)))
    bow = 1 + .04*band(rng.standard_normal(n), 2, 30)
    env = np.minimum(t/.06, 1) * np.clip((length - t)/.09, 0, 1)
    return band(s*bow, 180, 3600) * env * .2

def slit(f, length=.5):
    n = int(length*SR); t = tt(n)
    s = np.sin(2*np.pi*f*t)*np.exp(-t/.11) + .35*np.sin(2*np.pi*f*2.4*t)*np.exp(-t/.04) + .15*np.sin(2*np.pi*f*3.9*t)*np.exp(-t/.02)
    return s * np.minimum(t/.002, 1) * .4

def felt_harp(f, length=1.6):
    n = int(length*SR); t = tt(n)
    s = sum(a*np.sin(2*np.pi*f*k*(1 + .0004*k)*t)*np.exp(-t*(1.4 + k*1.1)) for k, a in ((1, 1), (2, .4), (3, .18)))
    return s * np.minimum(t/.008, 1) * np.clip((length - t)/.1, 0, 1) * .2

def peekaboo(length=1.1):
    n = int(length*SR); t = tt(n)
    f = 520 * 2**(np.clip(t/.45, 0, 1)*1.2)
    s = np.sin(2*np.pi*np.cumsum(f)/SR) * np.minimum(t/.03, 1) * np.clip((.55 - t)/.08, 0, 1)
    m = t > .48; td = t[m] - .48
    s[m] += (np.sin(2*np.pi*1760*td) + .3*np.sin(2*np.pi*4840*td)*np.exp(-td/.05)) * np.exp(-td/.35)
    return s * .22

NAMED.update({'peekaboo': peekaboo})

# melody bars in 8th notes (8 per bar); None = rest
SNEAK = [[('C5',1),(None,1),('D5',1),(None,1),('F5',1),(None,1),('A5',2)], [('G5',1),(None,1),('F5',1),(None,1),('D5',4)],
         [('C5',1),(None,1),('D5',1),(None,1),('F5',1),(None,1),('A5',1),('C6',1)], [('A5',2),('G5',2),('F5',4)]]
SMOOTH = [[('A5',3),('G5',1),('F5',4)], [('D5',3),('F5',1),('G5',4)], [('A5',2),('C6',2),('A5',2),('G5',2)], [('F5',8)]]
CH = {'F': ('F1', ['F3','A3','C4']), 'Dm': ('D2', ['F3','A3','D4']), 'Bb': ('Bb1', ['F3','Bb3','D4']), 'C': ('C2', ['E3','G3','C4']), 'Gm': ('G1', ['G3','Bb3','D4'])}
PROG_A = ['F', 'Dm', 'Bb', 'C']; PROG_B = ['Dm', 'Bb', 'Gm', 'C']

def kiki_long(dur, shift=0):
    BEAT = .5; E = BEAT/2; BAR = 4*BEAT
    tr = Track(dur); nb = int(dur // BAR)
    body = []; i = 0
    while len(body) < nb - 3:
        if i % 4 == 0: body += list(zip(SNEAK, PROG_A))
        elif i % 4 == 1: body += list(zip(SMOOTH, PROG_A))
        elif i % 4 == 2: body += list(zip([None]*4, PROG_B))
        else: body += list(zip(SNEAK[:2] + SMOOTH[2:], PROG_A))
        i += 1
    song = [(None, 'F'), (None, 'C')] + body[:nb - 3] + [([('F5', 8)], 'F')]
    last = len(song) - 1
    for bi, (mel, ch) in enumerate(song):
        t0 = bi*BAR; root, tri = CH[ch]; rf = freq(root, shift); fr = [freq(v, shift) for v in tri]; fin = bi == last
        tr.add(upright(rf*2, 1.0), t0, -.05, .9)
        if not fin:
            tr.add(upright(rf*3, .8), t0 + 2*BEAT, -.05, .6)
            for b in (0, 2):
                for k, f in enumerate(fr): tr.add(felt_harp(f*2, 1.5), t0 + b*BEAT + k*.03, -.3 + .3*k, .55 if mel else .7)
            for k in range(4): tr.add(slit(fr[(k + bi) % 3], .5), t0 + k*BEAT + E, .35 - .2*(k % 2), .22 if k % 2 else .3)
        else:
            for k, f in enumerate(fr): tr.add(felt_harp(f*2, 3.0), t0 + k*.15, -.3 + .3*k, .8)
        if mel:
            p = 0
            for note, ln in mel:
                if note: tr.add(erhu(freq(note, shift), ln*E*(1.0 if ln > 1 else .7) + (1.4 if fin else .04), slide=ln > 1), t0 + p*E, .05, 1.0)
                p += ln
    return tr.buf
