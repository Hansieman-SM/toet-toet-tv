"""Music + sfx for learning video Home ABC with The Big Four (ep/learn47_home_abc.js).
Slow, cosy 'snowy afternoon at home' tune in D major, 4/4 (beat = .6 s): a SHAKUHACHI-like bamboo flute lead (new: breathy,
hollow tone with a soft chiff at the start, a gentle pitch bend up into long notes and a slow vibrato), RHODES-like tine piano
chords (new: bell-like tine attack with a warm sustaining body and slow tremolo), a round fretless-style bass that slides softly
into each note, and a soft woodblock 'clock tick' on beats 2 and 4.
New sfx: 'clocktick' (tick-tock of a wall clock), 'pageflip' (a letter sliding out / paper), 'crackle2' (a cosy fire crackle)."""
import numpy as np
from audio2 import *

def shakuhachi(f, length):
    n = int(length*SR); t = tt(n)
    bend = 1 - .018*np.exp(-t/.09)                       # scoops up into the note
    vib = 1 + .004*np.sin(2*np.pi*5.0*t)*np.clip((t - .35)/.4, 0, 1)
    ph = 2*np.pi*np.cumsum(f*bend*vib)/SR
    tone = np.sin(ph) + .22*np.sin(2*ph) + .08*np.sin(3*ph)
    breath = band(rng.standard_normal(n), f*.8, f*3.5) * .22
    chiff = band(rng.standard_normal(n), 1500, 6000) * np.exp(-t/.03) * .25
    env = np.minimum(t/.07, 1) * np.clip((length - t)/.12, 0, 1) * (.85 + .15*np.sin(np.pi*np.clip(t/max(length, .2), 0, 1)))
    return (tone + breath + chiff) * env * .17

def rhodes(f, length=2.0):
    n = int(length*SR); t = tt(n)
    tine = np.sin(2*np.pi*f*7.1*t) * np.exp(-t/.05) * .25
    body = np.sin(2*np.pi*f*t + .6*np.sin(2*np.pi*f*t)*np.exp(-t/.4)) + .2*np.sin(4*np.pi*f*t)*np.exp(-t/.5)
    trem = 1 + .12*np.sin(2*np.pi*3.2*t)
    return (body*trem + tine) * np.minimum(t/.003, 1) * np.exp(-t/1.4) * np.clip((length - t)/.2, 0, 1) * .11

def fretless(f, length=1.1):
    n = int(length*SR); t = tt(n)
    sl = 1 - .03*np.exp(-t/.06)
    ph = 2*np.pi*np.cumsum(f*sl)/SR
    return (np.sin(ph) + .3*np.sin(2*ph)*np.exp(-t/.3)) * np.minimum(t/.02, 1) * np.exp(-t/.8) * np.clip((length - t)/.1, 0, 1) * .4

def woodblock(pitch=1.0):
    n = int(.1*SR); t = tt(n)
    return (np.sin(2*np.pi*900*pitch*t) + .4*np.sin(2*np.pi*2300*pitch*t)) * np.exp(-t/.015) * .05

def clocktick():
    n = int(1.3*SR); out = np.zeros(n)
    for k, p in enumerate((1.25, 1.0, 1.25, 1.0)):
        a = int(k*.32*SR); m = int(.06*SR); tk = tt(m)
        out[a:a+m] += (np.sin(2*np.pi*1800*p*tk) + band(rng.standard_normal(m), 2000, 8000)*.5) * np.exp(-tk/.006) * .45
    return out

def pageflip(length=.5):
    n = int(length*SR); t = tt(n)
    return band(rng.standard_normal(n), 1200, 7000) * np.sin(np.pi*t/length)**1.5 * (.6 + .4*np.sin(2*np.pi*14*t)) * .3

def crackle2(length=1.4):
    n = int(length*SR); t = tt(n); out = band(rng.standard_normal(n), 200, 900) * .04 * np.sin(np.pi*t/length)
    for i in range(16):
        a = int(rng.random()*(length - .05)*SR); m = int(.02*SR)
        out[a:a+m] += band(rng.standard_normal(m), 1500, 8000) * np.exp(-tt(m)/.003) * (.2 + .2*rng.random())
    return out

NAMED.update({'clocktick': clocktick, 'pageflip': pageflip, 'crackle2': crackle2})

# bar = 4 beats; melodies in beats
A = [[('F#5',1),('A5',1),('B5',2)], [('A5',1),('F#5',1),('E5',2)], [('D5',1),('E5',1),('F#5',1),('A5',1)], [('E5',4)],
     [('F#5',1),('A5',1),('D6',2)], [('C#6',1),('B5',1),('A5',2)], [('G5',1),('F#5',1),('E5',1),('C#5',1)], [('D5',4)]]
AC = ['D','A','G','A','D','A','G','D']
B = [[('B5',2),('A5',1),('G5',1)], [('F#5',2),('D5',2)], [('E5',1),('F#5',1),('G5',1),('B5',1)], [('A5',4)],
     [('D6',2),('B5',1),('A5',1)], [('G5',2),('E5',2)], [('F#5',1),('E5',1),('D5',1),('E5',1)], [('D5',4)]]
BC = ['G','D','Em','A','Bm','G','A','D']

def homeabc_long(dur, shift=0):
    BEAT = .6; BAR = 4*BEAT; tr = Track(dur)
    CH = {'D': ('D2', ['F#4','A4','D5']), 'A': ('A1', ['E4','A4','C#5']), 'G': ('G1', ['G4','B4','D5']), 'Em': ('E2', ['E4','G4','B4']),
          'Bm': ('B1', ['F#4','B4','D5'])}
    nb = int(dur // BAR); body = []; i = 0
    cyc = [(A, AC), (None, ['D','G','Em','A']), (B, BC), (A, AC), (None, ['Bm','G','D','A'])]
    while len(body) < nb - 3:
        m, c = cyc[i % len(cyc)]; body += list(zip(m if m else [None]*len(c), c)); i += 1
    song = [(None, 'D'), (None, 'A')] + body[:nb - 3] + [([('D5', 4)], 'D')]
    last = len(song) - 1
    for bi, (mel, ch) in enumerate(song):
        t0 = bi*BAR; root, tri = CH[ch]; rf = freq(root, shift); fr = [freq(nn, shift) for nn in tri]; fin = bi == last
        tr.add(fretless(rf, 3.0 if fin else 1.1), t0, 0, .85)
        if not fin:
            tr.add(fretless(rf*1.5, 1.0), t0 + 2*BEAT, 0, .6)
            for k in (1, 3): tr.add(woodblock(1.0 if k == 1 else .8), t0 + k*BEAT, .35, .8)
            for k in (0, 2):
                for j, f in enumerate(fr): tr.add(rhodes(f, 1.3), t0 + k*BEAT + j*.03, -.25 + .1*j, .5 if mel else .7)
        else:
            for j, f in enumerate(fr): tr.add(rhodes(f, 3.5), t0 + j*.1, -.25 + .2*j, .7)
        if mel:
            p = 0
            for note, ln in mel: tr.add(shakuhachi(freq(note, shift), ln*BEAT*.95 + (1.4 if fin else .1)), t0 + p*BEAT, .1, .95); p += ln
    return tr.buf
