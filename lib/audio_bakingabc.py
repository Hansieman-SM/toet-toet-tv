"""Music + sfx for learning video Baking ABC with The Big Four (ep/learn44_baking_abc.js).
Warm 'kitchen on a snowy day' tune in E-flat, 3/4 (gentle waltz): a PIPA-like lute lead (new: bright plucked lute tone; long notes
are played as a fast, soft tremolo that swells and fades), KANTELE-like zither chords (new: bright ringing plucked strings with
sympathetic shimmer, strummed low to high), a soft felt bass, and wooden-spoon taps + a whisk swirl as percussion (very soft).
New sfx: 'whisk' (quick whisking in a bowl), 'ding' (little oven-timer bell), 'stir' (spoon round a bowl)."""
import numpy as np
from audio2 import *

def pipa_pluck(f, length=.5):
    n = int(length*SR); t = tt(n)
    s = sum(np.sin(2*np.pi*k*f*t*(1 + .0007*k))*np.exp(-t*(3.2 + 1.6*k))/k**1.1 for k in range(1, 8))
    click = band(rng.standard_normal(n), 1800, 7000)*np.exp(-t/.004)*.25
    return (s + click) * np.minimum(t/.002, 1) * np.clip((length - t)/.04, 0, 1)

def pipa(f, length):
    """Short notes: one pluck. Long notes (> .5 s): a soft tremolo of fast plucks that swells and fades."""
    n = int(length*SR); out = np.zeros(n)
    if length < .5:
        p = pipa_pluck(f, min(length + .25, .8)); m = min(n, len(p)); out[:m] += p[:m]
    else:
        rate = 15.0; k = 0
        while k/rate < length - .05:
            t0 = k/rate; env = .55 + .45*np.sin(np.pi*min(t0/length, 1))
            p = pipa_pluck(f, .22)*(1.0 if k == 0 else .55*env); i = int(t0*SR); m = min(n - i, len(p)); out[i:i+m] += p[:m]; k += 1
    return band(out, 160, 7500) * .16

def kantele(f, length=1.6):
    n = int(length*SR); t = tt(n)
    s = sum(np.sin(2*np.pi*k*f*t)*np.exp(-t*(.9 + .5*k))/k**1.6 for k in range(1, 9))
    shimmer = np.sin(2*np.pi*f*2.003*t)*np.exp(-t*1.1)*.18 + np.sin(2*np.pi*f*3.006*t)*np.exp(-t*1.6)*.08
    return (s + shimmer) * np.minimum(t/.003, 1) * np.clip((length - t)/.15, 0, 1) * .2

def felt_bass(f, length=1.0):
    n = int(length*SR); t = tt(n)
    return (np.sin(2*np.pi*f*t) + .25*np.sin(4*np.pi*f*t)) * np.exp(-t*2.2) * np.minimum(t/.01, 1) * np.clip((length - t)/.08, 0, 1) * .42

def spoon(pitch=1.0):
    n = int(.08*SR); t = tt(n)
    return (np.sin(2*np.pi*620*pitch*t)*.6 + np.sin(2*np.pi*1450*pitch*t)*.3 + band(rng.standard_normal(n), 900, 3500)*.3) * np.exp(-t/.012) * .22

def whisk_swirl(length=.36):
    n = int(length*SR); t = tt(n)
    return band(rng.standard_normal(n), 3000, 9000) * np.sin(np.pi*t/length)**2 * (.6 + .4*np.sin(2*np.pi*16*t)) * .07

# sfx
def whisk(length=1.1):
    n = int(length*SR); t = tt(n)
    return band(rng.standard_normal(n), 2500, 8500) * (.5 + .5*np.sin(2*np.pi*9*t))**2 * np.sin(np.pi*t/length)**.8 * .32

def ding():
    n = int(1.6*SR); t = tt(n)
    return (np.sin(2*np.pi*2093*t) + .5*np.sin(2*np.pi*5230*t)*np.exp(-t*3) + .25*np.sin(2*np.pi*3140*t)) * np.exp(-t*2.2) * np.minimum(t/.002, 1) * .25

def stir(length=1.0):
    n = int(length*SR); t = tt(n)
    return band(rng.standard_normal(n), 500, 2400) * (.5 + .5*np.sin(2*np.pi*2.2*t)) * np.sin(np.pi*t/length) * .25

NAMED.update({'whisk': whisk, 'ding': ding, 'stir': stir})

# 3/4, bar = 3 beats; melodies in beats
A = [[('G5',1),('A#5',1),('D#6',1)], [('D6',2),('A#5',1)], [('C6',1),('G#5',1),('F5',1)], [('G5',3)],
     [('G5',1),('A#5',1),('D#6',1)], [('F6',2),('D6',1)], [('D#6',1),('C6',1),('A#5',1)], [('A#5',3)]]
AC = ['Eb','Bb','Ab','Eb','Eb','Bb','Cm','Bb']
B = [[('C6',2),('D#6',1)], [('A#5',2),('G5',1)], [('G#5',1),('C6',1),('F6',1)], [('D#6',3)],
     [('D6',1),('C6',1),('A#5',1)], [('G5',2),('G#5',1)], [('F5',1),('G5',1),('A#5',1)], [('D#5',3)]]
BC = ['Ab','Eb','Fm','Cm','Bb','Ab','Bb','Eb']

def bakingabc_long(dur, shift=0):
    BEAT = .66; BAR = 3*BEAT; tr = Track(dur)
    CH = {'Eb': ('D#2', ['G4','A#4','D#5']), 'Bb': ('A#1', ['F4','A#4','D5']), 'Ab': ('G#1', ['G#4','C5','D#5']), 'Cm': ('C2', ['G4','C5','D#5']),
          'Fm': ('F2', ['F4','G#4','C5'])}
    nb = int(dur // BAR); body = []; i = 0
    cyc = [(A, AC), (None, ['Eb','Ab','Bb','Eb']), (B, BC), (A, AC), (None, ['Cm','Ab','Fm','Bb'])]
    while len(body) < nb - 4:
        m, c = cyc[i % len(cyc)]; body += list(zip(m if m else [None]*len(c), c)); i += 1
    song = [(None, 'Eb'), (None, 'Bb')] + body[:nb - 4] + [([('D#6', 3)], 'Eb')]
    last = len(song) - 1
    for bi, (mel, ch) in enumerate(song):
        t0 = bi*BAR; root, tri = CH[ch]; rf = freq(root, shift); fr = [freq(nn, shift) for nn in tri]; fin = bi == last
        tr.add(felt_bass(rf, 2.4 if fin else 1.4), t0, 0, .9)
        if not fin:
            for k in (1, 2):   # kantele chord, strummed low to high on beats 2 and 3
                for j, f in enumerate(fr): tr.add(kantele(f, 1.3), t0 + k*BEAT + j*.025, -.35 + .15*j, .42 if mel else .6)
            tr.add(spoon(1.0), t0, .4, .5); tr.add(spoon(1.25), t0 + BEAT, .45, .3); tr.add(spoon(1.25), t0 + 2*BEAT, .45, .3)
            if bi % 2: tr.add(whisk_swirl(), t0 + 2*BEAT, .5, .6)
        else:
            for j, f in enumerate(fr + [fr[0]*2]): tr.add(kantele(f, 3.0), t0 + j*.12, -.3 + .2*j, .6)
        if mel:
            p = 0
            for note, ln in mel: tr.add(pipa(freq(note, shift), ln*BEAT*.95 + (1.2 if fin else 0)), t0 + p*BEAT, .12, .95); p += ln
    return tr.buf
