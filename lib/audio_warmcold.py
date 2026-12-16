"""Music + sfx for "Warm or Cold?" (The Big Four, episode en28 – snowy savanna, a shivering little bunny gets warm).
Cosy 3/4 waltz in E-flat, beat = .6 s – EUPHONIUM lead (new: warm, round conical brass, soft lip attack, slow vibrato that blooms
in), CLAVICHORD waltz chords on beats 2 + 3 (new: thin plucked-and-pressed keyboard string with a little 'bebung' wobble and a key
thump), pizzicato bass on 1, soft brushes, and 'icy' little glass-bell sparkles at phrase ends (new: high inharmonic tinkles).
New sfx: 'shiver' (brrr – fluttering teeth-chatter tremolo), 'sip' (small cosy slurp), 'sunglow' (warm rising shimmer),
'wrap' (soft woolly scarf swoosh)."""
import numpy as np
from audio2 import *

WC_A = [[('G4',2),('A#4',2),('D#5',2)], [('D5',4),('C5',2)], [('A#4',2),('C5',2),('D5',2)], [('D#5',6)],
        [('G5',2),('F5',2),('D#5',2)], [('C5',4),('D#5',2)], [('D5',2),('C5',2),('A#4',2)], [('D#5',6)]]
WC_ACH = ['Eb','Ab','Bb','Eb','Cm','Ab','Bb','Eb']
WC_B = [[('A#4',2),('D#5',2),('G5',2)], [('G#5',4),('G5',2)], [('F5',2),('D#5',2),('D5',2)], [('D#5',4),('A#4',2)],
        [('C5',2),('D#5',2),('G#5',2)], [('G5',4),('F5',2)], [('D#5',2),('D5',2),('F5',2)], [('D#5',6)]]
WC_BCH = ['Eb','Ab','Bb','Gm','Ab','Eb','Bb','Eb']

def euphonium(f, length):
    n = int(length*SR); t = tt(n)
    vib = 1 + .004*np.sin(2*np.pi*4.6*t)*np.clip((t - .35)/.5, 0, 1)
    ph = 2*np.pi*np.cumsum(f*vib)/SR
    bright = .55 + .45*np.minimum(t/.12, 1)          # brightens a little after the lip attack
    s = np.sin(ph) + .55*bright*np.sin(2*ph) + .28*bright*np.sin(3*ph) + .12*bright*np.sin(4*ph) + .05*np.sin(5*ph)
    lip = band(rng.standard_normal(n), f*1.5, f*6) * np.exp(-t/.03) * .18
    env = np.minimum(t/.06, 1) * np.clip((length - t)/.12, 0, 1) * (1 - .1*np.minimum(t/1.5, 1))
    return band(s + lip, 60, 3500) * env * .32

def clavichord(f, length=.5):
    n = int(length*SR); t = tt(n)
    beb = 1 + .002*np.sin(2*np.pi*5.5*t)
    ph = 2*np.pi*np.cumsum(f*beb)/SR
    s = sum((1/k**.9) * np.sin(k*ph) * np.exp(-t*(2.5 + 1.8*k)) for k in range(1, 8))
    thump = band(rng.standard_normal(n), 120, 700) * np.exp(-t/.012) * .25
    return (s + thump) * np.minimum(t/.003, 1) * np.clip((length - t)/.06, 0, 1) * .3

def ice_bell(f, length=1.6):
    n = int(length*SR); t = tt(n)
    s = sum(a*np.sin(2*np.pi*f*r*t)*np.exp(-t/d) for r, a, d in ((1, 1, .7), (2.76, .5, .35), (5.4, .3, .18), (8.9, .15, .08)))
    return s * np.minimum(t/.002, 1) * .12

def shiver(length=1.0):
    n = int(length*SR); t = tt(n)
    trem = (np.sin(2*np.pi*18*t) > .2).astype(float)
    chatter = band(rng.standard_normal(n), 1800, 5000) * trem * .35
    hum = np.sin(2*np.pi*np.cumsum(240 + 25*np.sin(2*np.pi*18*t))/SR) * .25 * (0.5 + .5*trem)
    env = np.minimum(t/.05, 1) * np.clip((length - t)/.2, 0, 1)
    return (chatter + hum) * env * .5

def sip(length=.55):
    n = int(length*SR); t = tt(n)
    f = 900 - 500*np.clip(t/length, 0, 1)
    s = band(rng.standard_normal(n), 400, 2600) * (.6 + .4*np.sin(2*np.pi*np.cumsum(f)/SR))
    env = np.sin(np.pi*np.clip(t/length, 0, 1))**1.5
    gulp = np.sin(2*np.pi*np.cumsum(300 - 120*np.clip((t - .38)/.12, 0, 1))/SR) * np.exp(-np.maximum(t - .38, 0)/.04) * (t > .38) * .5
    return (s * env * .4 + gulp) * .6

def sunglow(length=2.4):
    n = int(length*SR); t = tt(n); out = np.zeros(n)
    for k, nn in enumerate(['D#5', 'G5', 'A#5', 'D#6', 'G6']):
        st = k*.22; m = t >= st; td = t[m] - st
        out[m] += np.sin(2*np.pi*freq(nn)*td) * np.exp(-td/.9) * np.minimum(td/.08, 1)
    pad = sum(np.sin(2*np.pi*freq(nn)*t) for nn in ('D#4', 'G4', 'A#4')) * np.sin(np.pi*np.clip(t/length, 0, 1)) * .25
    return (out*.18 + pad*.25)

def wrap(length=.9):
    n = int(length*SR); t = tt(n)
    f = np.clip(t/length, 0, 1)
    s = band(rng.standard_normal(n), 300, 1800) * np.sin(np.pi*f)**1.2
    return s * .35

NAMED.update({'shiver': shiver, 'sip': sip, 'sunglow': sunglow, 'wrap': wrap, 'icebell': lambda f='G6': ice_bell(freq(f) if isinstance(f, str) else f)})

def warmcold_long(dur, shift=0):
    BEAT = .6; E = BEAT/2; BAR = 3*BEAT
    tr = Track(dur)
    CH = {'Eb': ('D#2', ['G3','A#3','D#4']), 'Ab': ('G#1', ['G#3','C4','D#4']), 'Bb': ('A#1', ['F3','A#3','D4']),
          'Cm': ('C2', ['G3','C4','D#4']), 'Gm': ('G1', ['G3','A#3','D4'])}
    nb = int(dur // BAR); body = []; i = 0
    cyc = [(WC_A, WC_ACH), (WC_B, WC_BCH), (None, ['Eb','Cm','Ab','Bb','Eb','Gm','Ab','Bb']), (WC_A, WC_ACH)]
    while len(body) < nb - 3:
        m, c = cyc[i % 4]; body += list(zip(m if m else [None]*8, c)); i += 1
    song = [(None,'Eb'),(None,'Bb')] + body[:nb - 3] + [([('D#5',6)], 'Eb')]
    last = len(song) - 1
    for bi, (mel, ch) in enumerate(song):
        t0 = bi*BAR; root, tri = CH[ch]; rf = freq(root, shift); fr = [freq(nn, shift) for nn in tri]; fin = bi == last
        if not fin:
            tr.add(pizz_bass(rf, .9), t0, -.05, .9)
            tr.add(pizz_bass(rf*1.5, .5), t0 + 2*BEAT + E, -.05, .35)
            for b in (1, 2):
                for k, f in enumerate(fr): tr.add(clavichord(f, .45), t0 + b*BEAT + k*.012, .3 - k*.15, .5)
            if bi >= 2:
                tr.add(sr_brush(), t0, .35, .35)
                for b in (1, 2): tr.add(sr_brush(), t0 + b*BEAT, .35, .22)
            if mel is None and bi >= 2:
                for k, idx in enumerate([0, 1, 2, 1, 2, 0]): tr.add(clavichord(fr[idx]*2, .55), t0 + k*E, -.3 + k*.1, .55)
            if bi % 8 == 7: tr.add(ice_bell(fr[2]*4, 1.6), t0 + 2*BEAT, .5, .5); tr.add(ice_bell(fr[0]*4, 1.6), t0 + 2*BEAT + E, -.5, .4)
        else:
            tr.add(pizz_bass(rf, 2.0), t0, 0, .9)
            for k, f in enumerate(fr): tr.add(clavichord(f*2, 2.4), t0 + k*.12, -.3 + k*.3, .6)
            tr.add(ice_bell(fr[2]*4, 2.0), t0 + .5, .4, .5)
        if mel:
            p = 0
            for note, ln in mel:
                if note != '-':
                    f = freq(note, shift); L = ln*E*1.02 + (2.4 if fin else .06)
                    tr.add(euphonium(f, L), t0 + p*E, .05, .95)
                p += ln
    return tr.buf
