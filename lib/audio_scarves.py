"""Music + sfx for "Long or Short?" (The Big Four, episode en34 – scarves on a windy winter morning, long and short).
A cosy 3/4 waltz in A (beat = .42 s): a NYCKELHARPA-like keyed fiddle lead (new: bowed, slightly nasal, with a shimmer of
sympathetic strings), OUD-like warm fretless plucked chords on beats 2 and 3 (new: each string settles from a hair sharp, rolled
strum on the last chord), a BALALAIKA-like plucked bass on beat 1 (new) and soft knitting-needle clicks (new).
New sfx: 'yarnpull' (a soft stretchy pull of wool), 'scarfwrap' (a woolly swish round the neck), 'gust' (a soft gust of wind)."""
import numpy as np
from audio2 import *

def nyckel(f, length):
    n = int(length*SR); t = tt(n)
    att = np.minimum(t/.07, 1); rel = np.clip((length - t)/.12, 0, 1)
    vib = 1 + .006*np.sin(2*np.pi*5.2*t)*np.minimum(t/.35, 1)
    ph = 2*np.pi*f*np.cumsum(vib)/SR
    body = np.sin(ph) + .55*np.sin(2*ph) + .38*np.sin(3*ph) + .22*np.sin(4*ph) + .12*np.sin(5*ph) + .06*np.sin(6*ph)
    bow = band(rng.standard_normal(n), f*1.5, f*6) * .05
    shimmer = sum(np.sin(2*np.pi*f*k*t + k)*np.exp(-t/.9)*(1 - np.exp(-t/.08)) for k in (1.5, 2.0, 3.0)) * .06
    return (body*.55 + bow + shimmer) * att * rel * .2

def oud(fs, length=.5, roll=False):
    """warm fretless plucked chord: each string starts a hair sharp and settles (a tiny 'bend'), soft rolled strum"""
    n = int(length*SR); t = tt(n); out = np.zeros(n)
    for k, f in enumerate(fs):
        a = int((k*.018 if roll else k*.006)*SR); m = n - a; tk = tt(m)
        fc = f*(1 + .012*np.exp(-tk/.03))
        ph = 2*np.pi*np.cumsum(fc)/SR
        out[a:] += (np.sin(ph) + .5*np.sin(2*ph)*np.exp(-tk/.3) + .3*np.sin(3*ph)*np.exp(-tk/.15) + .12*np.sin(4*ph)*np.exp(-tk/.08))*np.exp(-tk/.6)
    out += band(rng.standard_normal(n), 900, 4000)*np.exp(-t/.006)*.15
    return out / max(1, len(fs)) * np.minimum(t/.003, 1) * np.clip((length - t)/.08, 0, 1) * .2

def balalaika(f, length=.4):
    n = int(length*SR); t = tt(n)
    s = sum(np.sin(2*np.pi*f*h*t)*np.exp(-t*(3 + h*2.5))/h for h in range(1, 6))
    s += band(rng.standard_normal(n), 1500, 5000)*np.exp(-t/.004)*.2
    return s * np.minimum(t/.002, 1) * np.clip((length - t)/.05, 0, 1) * .34

def needles():
    n = int(.06*SR); t = tt(n)
    return (np.sin(2*np.pi*3400*t) + .6*np.sin(2*np.pi*5100*t)) * np.exp(-t/.006) * .05

def yarnpull(length=.7):
    n = int(length*SR); t = tt(n); k = t/length
    env = np.sin(np.pi*np.clip(k, 0, 1))**1.5
    fuzz = band(rng.standard_normal(n), 500, 3000) * .25
    tone = np.sin(2*np.pi*np.cumsum(300 + 260*k)/SR) * .08
    return (fuzz + tone) * env * .7

def scarfwrap(length=.8):
    n = int(length*SR); t = tt(n); k = t/length
    sw = band(rng.standard_normal(n), 250, 2200) * np.sin(np.pi*k)**2 * (1 + .5*np.sin(2*np.pi*3*t))
    thump = np.sin(2*np.pi*140*t)*np.exp(-np.maximum(t - .55*length, 0)/.06)*(t > .55*length) * .3
    return (sw*.45 + thump) * .8

def gust(length=3.0):
    n = int(length*SR); t = tt(n); k = t/length
    env = np.sin(np.pi*np.clip(k, 0, 1))**2
    return band(rng.standard_normal(n), 200, 1400) * env * (1 + .4*np.sin(2*np.pi*.7*t)) * .18

NAMED.update({'yarnpull': yarnpull, 'scarfwrap': scarfwrap, 'gust': gust})

# 3/4 – each bar = 3 beats; melody in beats
A = [[('E5',1),('A5',1),('C#6',1)], [('B5',2),('A5',1)], [('F#5',1),('A5',1),('D6',1)], [('C#6',3)],
     [('B5',1),('C#6',1),('D6',1)], [('E6',2),('C#6',1)], [('B5',1),('A5',1),('G#5',1)], [('A5',3)]]
AC = ['A','E','D','A','E','A','E','A']
B = [[('C#6',2),('B5',1)], [('A5',2),('F#5',1)], [('D6',2),('C#6',1)], [('B5',3)],
     [('A5',1),('B5',1),('C#6',1)], [('F#5',2),('A5',1)], [('G#5',1),('B5',1),('E5',1)], [('A5',3)]]
BC = ['A','D','D','E','A','D','E','A']

def scarves_long(dur, shift=0):
    BEAT = .42; BAR = 3*BEAT; tr = Track(dur)
    CH = {'A': ('A1', ['A4','C#5','E5']), 'E': ('E2', ['G#4','B4','E5']), 'D': ('D2', ['F#4','A4','D5']), 'F#m': ('F#1', ['F#4','A4','C#5'])}
    nb = int(dur // BAR); body = []; i = 0
    cyc = [(A, AC), (None, ['A','F#m','D','E']), (B, BC), (A, AC), (None, ['D','E','A','A'])]
    while len(body) < nb - 3:
        m, c = cyc[i % len(cyc)]; body += list(zip(m if m else [None]*len(c), c)); i += 1
    song = [(None, 'A'), (None, 'E')] + body[:nb - 3] + [([('A5', 3)], 'A')]
    last = len(song) - 1
    for bi, (mel, ch) in enumerate(song):
        t0 = bi*BAR; root, ar = CH[ch]; rf = freq(root, shift); fr = [freq(nn, shift) for nn in ar]; fin = bi == last
        tr.add(balalaika(rf, 2.0 if fin else .5), t0, 0, .8)
        if not fin:
            for k in (1, 2): tr.add(oud(fr, .45), t0 + k*BEAT, -.3, .55 if mel else .75)
            for k in range(3): tr.add(needles(), t0 + k*BEAT + BEAT*.5, .35, .5)
        else:
            tr.add(oud(fr, 2.4, roll=True), t0, -.3, .7)
        if mel:
            p = 0
            for note, ln in mel: tr.add(nyckel(freq(note, shift), ln*BEAT*.97 + (1.2 if fin else .12)), t0 + p*BEAT, .12, .95); p += ln
    return tr.buf
