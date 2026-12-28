"""Music + sfx for learning video Bath Time ABC with The Big Four (ep/learn50_bath_abc.js).
Gentle, bouncy 'splashy bath' tune in G major, 6/8 (eighth = .25 s, bar = 1.5 s): a WATER-WHISTLE lead (new: the warbling
tone of a little bird-whistle filled with water – a round sine with a soft quick wobble that bubbles up at each note start),
plucked BASS UKULELE (round, short and woody), soft nylon-string arpeggios and soft hand BONGOS (high/low, played with the
fingertips). New sfx: 'bubbles' (a little stream of popping bubbles), 'drip' (a single water drop into the bath), 'scrub'
(a soft brush scrubbing to and fro)."""
import numpy as np
from audio2 import *

def waterwhistle(f, length):
    n = int(length*SR); t = tt(n)
    burb = 1 + .025*np.sin(2*np.pi*13*t)*np.exp(-t/.12) + .006*np.sin(2*np.pi*9*t)
    ph = 2*np.pi*np.cumsum(f*burb)/SR
    tone = np.sin(ph) + .12*np.sin(2*ph) + .05*np.sin(3*ph)
    air = band(rng.standard_normal(n), f*.9, f*3) * .08
    env = np.minimum(t/.04, 1) * np.clip((length - t)/.1, 0, 1) * (.8 + .2*np.exp(-t/.3))
    return (tone + air) * env * .16

def bassuke(f, length=.6):
    n = int(length*SR); t = tt(n)
    s = np.sin(2*np.pi*f*t) + .35*np.sin(4*np.pi*f*t)*np.exp(-t/.08) + .1*np.sin(6*np.pi*f*t)*np.exp(-t/.05)
    return s * np.minimum(t/.004, 1) * np.exp(-t/.28) * np.clip((length - t)/.05, 0, 1) * .42

def nylon(f, length=1.2):
    n = int(length*SR); t = tt(n)
    s = sum(np.sin(2*np.pi*k*f*t)*np.exp(-t*(1.6 + k*1.1))/k**1.2 for k in range(1, 6))
    return s * np.minimum(t/.003, 1) * np.clip((length - t)/.1, 0, 1) * .12

def bongo(high=True, g=1.0):
    n = int(.25*SR); t = tt(n); f0 = 420 if high else 300
    f = f0*(1 + .25*np.exp(-t/.02))
    s = np.sin(2*np.pi*np.cumsum(f)/SR)*np.exp(-t/.07) + band(rng.standard_normal(n), 800, 4000)*np.exp(-t/.008)*.3
    return s * .1 * g

def bubbles(length=1.2):
    n = int(length*SR); out = np.zeros(n)
    for i in range(9):
        a = int((.04 + i*.11 + rng.random()*.05)*SR); m = int(.07*SR); tb = tt(m); f0 = 500 + rng.random()*700
        out[a:a+m] += np.sin(2*np.pi*np.cumsum(f0*(1 + 1.8*tb/.07))/SR) * np.exp(-tb/.02) * (.25 + .15*rng.random())
    return out

def drip():
    n = int(.6*SR); t = tt(n)
    plink = np.sin(2*np.pi*np.cumsum(900*(1 + 1.2*np.exp(-t/.015)))/SR) * np.exp(-t/.05) * .45
    ring = np.sin(2*np.pi*1400*t) * np.exp(-t/.18) * .06
    return plink + ring

def scrub(length=1.0):
    n = int(length*SR); t = tt(n)
    return band(rng.standard_normal(n), 1500, 7000) * (.5 + .5*np.abs(np.sin(2*np.pi*3*t))) * np.sin(np.pi*t/length) * .22

NAMED.update({'bubbles': bubbles, 'drip': drip, 'scrub': scrub})

# a bar = 6 eighths; melodies in eighths
A = [[('D5',2),('B4',1),('D5',2),('G5',1)], [('E5',3),('D5',3)], [('B4',2),('C5',1),('D5',2),('E5',1)], [('D5',6)],
     [('G5',2),('F#5',1),('E5',2),('D5',1)], [('C5',3),('E5',3)], [('D5',2),('B4',1),('A4',2),('B4',1)], [('G4',6)]]
AC = ['G','C','G','D','Em','C','D','G']
B = [[('B5',3),('A5',2),('G5',1)], [('A5',3),('E5',3)], [('F#5',2),('G5',1),('A5',2),('D5',1)], [('D5',6)],
     [('E5',2),('G5',1),('B5',2),('A5',1)], [('G5',3),('E5',3)], [('D5',2),('E5',1),('F#5',2),('A5',1)], [('G5',6)]]
BC = ['Em','Am','D','D','C','Em','D','G']

def bathabc_long(dur, shift=0):
    E = .25; BAR = 6*E; tr = Track(dur)
    CH = {'G': ('G1', ['G3','B3','D4']), 'C': ('C2', ['C4','E4','G4']), 'D': ('D2', ['D4','F#4','A4']), 'Em': ('E2', ['E4','G4','B4']),
          'Am': ('A1', ['A3','C4','E4'])}
    nb = int(dur // BAR); body = []; i = 0
    cyc = [(A, AC), (None, ['G','Em','C','D']), (B, BC), (A, AC), (None, ['C','D','G','G'])]
    while len(body) < nb - 3:
        m, c = cyc[i % len(cyc)]; body += list(zip(m if m else [None]*len(c), c)); i += 1
    song = [(None, 'G'), (None, 'D')] + body[:nb - 3] + [([('G5', 6)], 'G')]
    last = len(song) - 1
    for bi, (mel, ch) in enumerate(song):
        t0 = bi*BAR; root, tri = CH[ch]; rf = freq(root, shift) * 2; fr = [freq(nn, shift) for nn in tri]; fin = bi == last
        tr.add(bassuke(rf, 2.0 if fin else .7), t0, 0, .9)
        if not fin:
            tr.add(bassuke(rf*1.5, .6), t0 + 3*E, 0, .6)
            for k, o in enumerate([0, 1, 2, 1, 2, 1]): tr.add(nylon(fr[o]*2, 1.0), t0 + k*E, -.3 + .12*(k % 3), .55 if mel else .75)
            tr.add(bongo(False, .8), t0, .3, 1); tr.add(bongo(True, .5), t0 + 2*E, .35, 1); tr.add(bongo(True, .7), t0 + 3*E, .3, 1); tr.add(bongo(True, .4), t0 + 5*E, .35, 1)
        else:
            for j, f in enumerate(fr): tr.add(nylon(f*2, 3.0), t0 + j*.08, -.2 + .2*j, .8)
        if mel:
            p = 0
            for note, ln in mel: tr.add(waterwhistle(freq(note, shift), ln*E*.95 + (1.2 if fin else .05)), t0 + p*E, .1, .95); p += ln
    return tr.buf
