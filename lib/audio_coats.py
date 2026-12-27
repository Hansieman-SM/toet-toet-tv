"""Music + sfx for learning video #49 "Can You Find It? Whose Pattern Is It?" (ep/learn49_patterns.js) – The Big Four on a crisp
winter day on the savanna. A light, curious 4/4 tune in F (beat .52 s): a KAVAL-like rim-blown flute lead (new: airy, slightly
hollow end-blown flute with a quick light vibrato and a breathy attack), VALIHA-like bamboo tube-zither arpeggios (new: bright plucked
strings on a bamboo body – a short woody knock plus a soft buzz), a CAXIXI-like basket-rattle shuffle (new: seed rattle with a
dry 'tchk' on the off-beats), round soft bass on 1 and 3. Quiet bars every other phrase so the question and pause stay calm.
New sfx: 'magnify' – a soft glassy shimmer that rises, for the magnifying glass."""
import numpy as np
from audio2 import *

def kaval(f, length):
    n = int(length*SR); t = tt(n)
    vib = 1 + .006*np.sin(2*np.pi*5.4*t)*np.clip((t - .15)/.3, 0, 1)
    ph = 2*np.pi*f*np.cumsum(vib)/SR
    s = np.sin(ph) + .28*np.sin(2*ph) + .18*np.sin(3*ph) + .05*np.sin(5*ph)
    air = band(rng.standard_normal(n), f*1.5, f*6) * (.1 + .12*np.exp(-t/.06))
    env = np.minimum(t/.05, 1) * np.clip((length - t)/.12, 0, 1)
    return band(s + air, 200, 5000) * env * .19

def valiha(f, length=1.0):
    n = int(length*SR); t = tt(n)
    s = sum(a*np.sin(2*np.pi*f*k*t)*np.exp(-t*(2.6 + k*1.4)) for k, a in ((1, 1), (2, .55), (3, .3), (5, .12)))
    knock = band(rng.standard_normal(n), 400, 1800)*np.exp(-t/.012)*.35
    buzz = np.sign(np.sin(2*np.pi*f*t))*np.exp(-t/.08)*.04
    return (s + knock + buzz) * np.minimum(t/.002, 1) * np.clip((length - t)/.08, 0, 1) * .15

def caxixi(accent=False):
    n = int(.16*SR); t = tt(n)
    s = band(rng.standard_normal(n), 3000, 9000) * (np.exp(-t/.025) + .3*np.exp(-np.maximum(t - .05, 0)/.02)*(t > .05))
    return s * (.11 if accent else .07)

def magnify():
    n = int(1.4*SR); t = tt(n)
    f = 900*2**(t/1.4*1.0)
    s = sum(np.sin(2*np.pi*np.cumsum(f*k)/SR)*a for k, a in ((1, 1), (2.01, .4), (3.02, .2)))
    return s * np.sin(np.pi*np.clip(t/1.4, 0, 1))**2 * .12

NAMED.update({'magnify': magnify})

MEL_A = [[('C5',2),('F5',2),('A5',2),('G5',2)], [('F5',3),('D5',1),('C5',4)], [('D5',2),('F5',2),('G5',2),('A5',2)], [('G5',6),(None,2)],
         [('A5',2),('C6',2),('A5',2),('G5',2)], [('F5',3),('G5',1),('A5',4)], [('G5',2),('F5',2),('D5',2),('E5',2)], [('F5',6),(None,2)]]
MEL_B = [[('A5',3),('B-5',1),('C6',4)], [('D6',2),('C6',2),('A5',4)], [('B-5',3),('A5',1),('G5',4)], [('A5',6),(None,2)],
         [('F5',3),('G5',1),('A5',4)], [('C6',2),('A5',2),('G5',4)], [('F5',2),('G5',2),('E5',2),('C5',2)], [('F5',6),(None,2)]]
CH_A = ['F', 'Bb', 'Dm', 'C', 'F', 'Dm', 'Bb', 'F']; CH_B = ['F', 'Bb', 'Gm', 'C', 'Dm', 'F', 'C', 'F']
CH = {'F': ('F1', ['F3', 'A3', 'C4']), 'Bb': ('A#1', ['A#3', 'D4', 'F4']), 'Dm': ('D2', ['D4', 'F4', 'A4']), 'C': ('C2', ['C4', 'E4', 'G4']),
      'Gm': ('G1', ['G3', 'A#3', 'D4'])}

def _n(note): return note.replace('B-', 'A#')

def coats_long(dur, shift=0):
    BEAT = .52; E = BEAT/2; BAR = 4*BEAT
    tr = Track(dur); nb = int(dur // BAR)
    body = []; i = 0
    while len(body) < nb - 3:
        if i % 4 == 0: body += list(zip(MEL_A, CH_A))
        elif i % 4 == 1: body += list(zip([None]*8, CH_A))
        elif i % 4 == 2: body += list(zip(MEL_B, CH_B))
        else: body += list(zip([None]*4 + MEL_A[4:], CH_A))
        i += 1
    song = [(None, 'F'), (None, 'C')] + body[:nb - 3] + [([('F5', 8)], 'F')]
    last = len(song) - 1
    for bi, (mel, ch) in enumerate(song):
        t0 = bi*BAR; root, tri = CH[ch]; rf = freq(root, shift); fr = [freq(v, shift) for v in tri]; fin = bi == last
        tr.add(soft_bass(rf*2, 1.0), t0, -.05, .85)
        if not fin:
            tr.add(soft_bass(rf*3, .8), t0 + 2*BEAT, -.05, .55)
            seq = [fr[0], fr[2], fr[1]*2, fr[2], fr[0]*2, fr[2], fr[1]*2, fr[1]]
            for k, f in enumerate(seq): tr.add(valiha(f*2, .9), t0 + k*E, .3 - .12*(k % 4), .6 if mel else .8)
            for k in range(8):
                if k % 2: tr.add(caxixi(k == 3 or k == 7), t0 + k*E, .45, 1.0)
        else:
            for k, f in enumerate(fr): tr.add(valiha(f*2, 3.0), t0 + k*.12, -.3 + .3*k, .9)
        if mel:
            p = 0
            for note, ln in mel:
                if note: tr.add(kaval(freq(_n(note), shift), ln*E + (1.4 if fin else .06)), t0 + p*E, -.05, 1.0)
                p += ln
    return tr.buf
