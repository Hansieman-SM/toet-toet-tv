"""Music + sfx for "Left or Right?" (Little Truck Toet, episode en29 – following Olli the Owl's map through the snow).
Walking 4/4 tune in C, beat = .5 s, written as a conversation between LEFT and RIGHT: a CHARANGO (new: small double-strung pluck,
bright, slightly detuned pairs) plays the first half of every phrase on the left side, a BALAFON (new: wooden bars with a soft
gourd buzz) answers on the right side. Pizzicato bass, 'footstep' wood ticks that go left – right – left – right, soft brushes.
New sfx: 'goleft' / 'goright' (two notes stepping down / up with a wooden tick), 'mapopen' (paper unrolling)."""
import numpy as np
from audio2 import *

def charango(f, length=1.0):
    n = int(length*SR); t = tt(n); s = np.zeros(n)
    for det, dl in ((1.0, 0), (1.0035, .009)):
        td = np.maximum(t - dl, 0); on = t >= dl
        s += on * sum((1/k**1.1) * np.sin(2*np.pi*k*f*det*td) * np.exp(-td*(2.2 + 1.7*k)) for k in range(1, 8))
    nail = band(rng.standard_normal(n), 2500, 7000) * np.exp(-t/.005) * .15
    return (s + nail) * np.minimum(t/.002, 1) * np.clip((length - t)/.08, 0, 1) * .27

def balafon(f, length=.8):
    n = int(length*SR); t = tt(n)
    s = np.sin(2*np.pi*f*t)*np.exp(-t/.22) + .4*np.sin(2*np.pi*f*3.9*t)*np.exp(-t/.05) + .12*np.sin(2*np.pi*f*9.2*t)*np.exp(-t/.02)
    buzz = np.tanh(4*np.sin(2*np.pi*f*t)) * np.exp(-t/.12) * .10
    return (s + band(buzz, 600, 4000)) * np.minimum(t/.003, 1) * .55

def wood_step(hi=False):
    n = int(.09*SR); t = tt(n); f = 980 if hi else 760
    return (np.sin(2*np.pi*f*t) + .3*np.sin(2*np.pi*f*2.6*t)) * np.exp(-t/.018) * .28

def go_side(up):
    a, b = (('E5', 'G5') if up else ('G5', 'E5'))
    n = int(1.1*SR); out = np.zeros(n)
    for k, nn in enumerate((a, b)):
        i = int(k*.2*SR); s = balafon(freq(nn)*2, .8); out[i:i+len(s)] += s[:n-i]
        w = wood_step(up); out[i:i+len(w)] += w
    return out * .7

def mapopen(length=.9):
    n = int(length*SR); t = tt(n)
    cr = band(rng.standard_normal(n), 1500, 6500) * (.5 + .5*np.sin(2*np.pi*(9 + 9*t)*t))**2
    return cr * np.sin(np.pi*t/length)**.8 * .28

NAMED.update({'goleft': lambda: go_side(False), 'goright': lambda: go_side(True), 'mapopen': mapopen})

# bar = 8 eighths; first half = left (charango), second half = right (balafon)
A = [[('E5',1),('G5',1),('C6',2),('E5',1),('G5',1),('C6',2)], [('A5',2),('G5',2),('F5',2),('E5',2)], [('D5',1),('F5',1),('A5',2),('D5',1),('F5',1),('B5',2)], [('G5',4),('C6',4)],
     [('C6',2),('B5',1),('A5',1),('A5',2),('G5',1),('E5',1)], [('F5',2),('A5',2),('G5',2),('E5',2)], [('D5',2),('E5',2),('F5',2),('D5',2)], [('C5',4),('C6',4)]]
AC = ['C','F','Dm','G','Am','F','G','C']
B = [[('A5',2),('C6',2),('B5',2),('A5',2)], [('G5',4),('E5',4)], [('F5',2),('A5',2),('G5',2),('F5',2)], [('E5',4),('G5',4)],
     [('A5',1),('B5',1),('C6',2),('A5',1),('B5',1),('D6',2)], [('C6',2),('G5',2),('A5',2),('E5',2)], [('F5',2),('E5',2),('D5',2),('B4',2)], [('C5',4),('C6',4)]]
BC = ['Am','C','F','C','F','Em','G','C']

def leftright_long(dur, shift=0):
    BEAT = .5; E = BEAT/2; BAR = 4*BEAT
    tr = Track(dur)
    CH = {'C': ('C2', ['E4','G4','C5']), 'F': ('F2', ['F4','A4','C5']), 'G': ('G1', ['D4','G4','B4']), 'Am': ('A1', ['E4','A4','C5']),
          'Dm': ('D2', ['F4','A4','D5']), 'Em': ('E2', ['E4','G4','B4'])}
    nb = int(dur // BAR); body = []; i = 0
    cyc = [(A, AC), (None, ['C','Am','F','G','C','Em','F','G']), (B, BC), (A, AC), (None, ['F','C','Dm','G','F','C','G','G'])]
    while len(body) < nb - 4:
        m, c = cyc[i % len(cyc)]; body += list(zip(m if m else [None]*8, c)); i += 1
    song = [(None,'C'),(None,'G')] + body[:nb - 4] + [([('C5',4),('C6',4)], 'C')]
    last = len(song) - 1
    for bi, (mel, ch) in enumerate(song):
        t0 = bi*BAR; root, tri = CH[ch]; rf = freq(root, shift); fr = [freq(nn, shift) for nn in tri]; fin = bi == last
        if not fin:
            tr.add(pizz_bass(rf*2, .6), t0, -.05, .7); tr.add(pizz_bass(rf*3, .5), t0 + 2*BEAT, .05, .5)
            for b in range(4): tr.add(wood_step(b % 2 == 1), t0 + b*BEAT, -.7 if b % 2 == 0 else .7, .33)
            for b in (1, 3): tr.add(sr_brush(), t0 + b*BEAT, .2, .3)
            if mel is None and bi >= 2:
                for k, idx in enumerate([0, 1, 2, 1, 0, 1, 2, 1]):
                    left = k < 4
                    tr.add(charango(fr[idx], .8) if left else balafon(fr[idx], .7), t0 + k*E, -.5 if left else .5, .55)
            else:
                for k, f in enumerate(fr): tr.add(charango(f, .5), t0 + BEAT + k*.012, -.25, .2); tr.add(charango(f, .5), t0 + 3*BEAT + k*.012, .25, .2)
        else:
            tr.add(pizz_bass(rf*2, 1.8), t0, 0, .8)
            for k, f in enumerate(fr): tr.add(charango(f, 2.2), t0 + k*.1, -.4 + k*.4, .5)
        if mel:
            p = 0
            for note, ln in mel:
                f = freq(note, shift); L = ln*E + (1.4 if fin else .45)
                tr.add(charango(f, L) if p < 4 else balafon(f, L), t0 + p*E, -.45 if p < 4 else .45, .95 if p < 4 else .8); p += ln
    return tr.buf
