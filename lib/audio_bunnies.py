"""Music + sfx for learning video #45 10 Little Snow Bunnies with Little Truck Toet (ep/learn45_bunnies.js).
Bouncy, light 2/4 in G major: hulusi-like gourd-flute lead with a soft fifth drone under it (new: reedy, slightly nasal, gentle
vibrato), sheng-like mouth-organ chords (new: clusters of soft free-reed tones that breathe in and out on the off-beats),
tabla-like tuned hand drums (new: a ringing 'na' with a pitch bend and a low 'ge' thump), round felt bass.
New sfx: bunhop (a soft snowy hop: muffled thump + powder crunch), nosetwitch (three tiny sniffs)."""
import numpy as np
from audio2 import *

def hulusi(f, length):
    n = int(length*SR); t = tt(n)
    vib = 1 + .006*np.sin(2*np.pi*5.2*t)*np.minimum(t/.35, 1)
    ph = 2*np.pi*f*np.cumsum(vib)/SR
    reed = np.sin(ph) + .45*np.sin(2*ph) + .3*np.sin(3*ph) + .12*np.sin(5*ph)
    breath = band(rng.standard_normal(n), f, f*4) * .06
    env = np.minimum(t/.05, 1) * np.clip((length - t)/.1, 0, 1)
    return (reed + breath) * env * .26

def drone(f, length):
    n = int(length*SR); t = tt(n)
    s = np.sin(2*np.pi*f*t) + .3*np.sin(2*np.pi*2*f*t) + .25*np.sin(2*np.pi*1.5*f*t)
    env = np.minimum(t/.4, 1) * np.clip((length - t)/.4, 0, 1)
    return s * env * .05

def sheng(freqs, length):
    n = int(length*SR); t = tt(n)
    swell = np.sin(np.pi*np.clip(t/length, 0, 1))**1.2
    s = sum(np.sin(2*np.pi*f*t) + .35*np.sin(4*np.pi*f*t) + .15*np.sin(6*np.pi*f*t) for f in freqs) / len(freqs)
    s += band(rng.standard_normal(n), 800, 3000) * .03
    return s * swell * .2

def tabla_na(f, length=.7):
    n = int(length*SR); t = tt(n)
    fb = f * (1 + .04*np.exp(-t/.03))
    ph = 2*np.pi*np.cumsum(fb)/SR
    s = (np.sin(ph) + .5*np.sin(2.02*ph)*np.exp(-t/.08) + .3*np.sin(3.01*ph)*np.exp(-t/.05)) * np.exp(-t/.22)
    s += band(rng.standard_normal(n), 2000, 6000) * np.exp(-t/.008) * .25
    return s * np.minimum(t/.002, 1) * .32

def tabla_ge(length=.6):
    n = int(length*SR); t = tt(n)
    f = 85 + 50*np.exp(-t/.06)
    return np.sin(2*np.pi*np.cumsum(f)/SR) * np.exp(-t/.2) * np.minimum(t/.004, 1) * .45

def felt_bass_b(f, length=.5):
    n = int(length*SR); t = tt(n)
    return (np.sin(2*np.pi*f*t) + .2*np.sin(4*np.pi*f*t)) * np.minimum(t/.01, 1) * np.exp(-t/.28) * .55

def bunhop(length=.35):
    n = int(length*SR); t = tt(n)
    thump = np.sin(2*np.pi*(110 + 90*np.exp(-t/.02))*t) * np.exp(-t/.05) * .7
    crunch = band(rng.standard_normal(n), 1500, 5000) * np.exp(-t/.03) * .35
    return (thump + crunch) * .6

def nosetwitch(length=.6):
    n = int(length*SR); out = np.zeros(n)
    for k in range(3):
        m = int(.07*SR); tm = tt(m)
        s = band(rng.standard_normal(m), 2500, 7000) * np.sin(np.pi*tm/.07)**2 * .35
        i = int(k*.14*SR); out[i:i+m] += s[:n-i]
    return out

NAMED.update({'bunhop': bunhop, 'nosetwitch': nosetwitch})

# 2/4: 4 eighths per bar (E = eighth)
BU_A = [[('D5',1),('G5',1),('B5',2)], [('A5',1),('B5',1),('A5',1),('G5',1)], [('E5',1),('G5',1),('A5',2)], [('D5',4)],
        [('D5',1),('G5',1),('B5',1),('D6',1)], [('C6',2),('B5',1),('A5',1)], [('G5',1),('A5',1),('B5',1),('A5',1)], [('G5',4)]]
BU_ACH = ['G','D','C','D','G','C','D','G']
BU_B = [[('B5',1),('C6',1),('D6',2)], [('E6',1),('D6',1),('B5',2)], [('C6',1),('B5',1),('A5',2)], [('G5',1),('A5',1),('B5',2)],
        [('B5',1),('C6',1),('D6',2)], [('E6',2),('D6',1),('B5',1)], [('A5',1),('G5',1),('A5',1),('B5',1)], [('G5',4)]]
BU_BCH = ['G','C','Am','G','Em','C','D','G']

def bunnies_long(dur, shift=0):
    BEAT = .42; E = BEAT/2; BAR = 2*BEAT
    tr = Track(dur)
    CH = {'G': ('G1', ['G4','B4','D5']), 'D': ('D2', ['F#4','A4','D5']), 'C': ('C2', ['E4','G4','C5']),
          'Am': ('A1', ['E4','A4','C5']), 'Em': ('E2', ['E4','G4','B4'])}
    nb = int(dur // BAR); body = []; i = 0
    cyc = [(BU_A, BU_ACH), ([None]*8, BU_ACH), (BU_B, BU_BCH), ([None]*8, BU_BCH)]
    while len(body) < nb - 3:
        m, c = cyc[i % 4]; body += list(zip(m, c)); i += 1
    song = [(None, 'G'), (None, 'D')] + body[:nb - 3] + [([('G5', 4)], 'G')]
    last = len(song) - 1
    # a quiet drone on G and D the whole way through (very soft)
    for k in range(int(dur // 8) + 1):
        tr.add(drone(freq('G3', shift), 8.6), k*8, -.2, 1.0); tr.add(drone(freq('D4', shift), 8.6), k*8, .2, .7)
    for bi, (mel, ch) in enumerate(song):
        t0 = bi*BAR; root, tri = CH[ch]; fin = bi == last
        fr = [freq(nn, shift) for nn in tri]; rf = freq(root, shift)
        tr.add(felt_bass_b(rf*2, .45 if not fin else 2.0), t0, -.1, .9)
        if not fin: tr.add(felt_bass_b(rf*3, .35), t0 + BEAT, -.1, .55)
        # tabla: ge on 1, na on the "and"s, a soft na on 2
        tr.add(tabla_ge(), t0, .05, .6)
        if not fin:
            tr.add(tabla_na(freq('D5', shift)), t0 + E, .3, .45); tr.add(tabla_na(freq('G5', shift)), t0 + BEAT, .3, .35)
            tr.add(tabla_na(freq('D5', shift)), t0 + 3*E, .3, .4)
            # sheng chord breathing on the off-beats
            tr.add(sheng(fr, E*1.6), t0 + E, -.35, .7 if mel else .95); tr.add(sheng(fr, E*1.6), t0 + 3*E, -.35, .6 if mel else .85)
        else:
            tr.add(sheng(fr + [fr[0]*2], 2.6), t0, -.3, 1.0)
        if mel:
            p = 0
            for note, ln in mel:
                if note != '-':
                    L = ln*E + (2.0 if fin else .05)
                    tr.add(hulusi(freq(note, shift), L), t0 + p*E, .15, 1.0)
                p += ln
    return tr.buf
