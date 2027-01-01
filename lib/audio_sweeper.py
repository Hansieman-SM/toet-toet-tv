"""Music + sfx for "Suzy the Street Sweeper" (Toet's Helper Friends, episode en37 – New Year's morning, messy / clean, tidying up together).
SAMPLED instruments (lib/sfsynth.py, GeneralUser GS): a sunny, easy-going 4/4 in G at 100 bpm (E = one eighth).
Lead: steel drums (A part) and ocarina (B part) – new combination; clean electric guitar plays soft off-beat chords,
fretless bass walks on beats 1 and 3, congas (low/high) and a cabasa keep a gentle shuffle. Mixing/reverb/loudness in audiolib.render().
New sfx: 'sweep' (round brushes whirring over the road, with little confetti ticks), 'gulp' (a soft upward whoop when the
confetti goes into the hopper), 'backup' (three friendly reversing beeps)."""
import numpy as np
from audio2 import *
from sfsynth import inst, chord, drum

A = [[('D5',2),('B4',1),('G4',1),('B4',2),('D5',2)], [('E5',2),('D5',1),('B4',1),('A4',4)],
     [('C5',2),('E5',1),('C5',1),('A4',2),('C5',2)], [('B4',3),('A4',1),('G4',4)],
     [('G4',1),('A4',1),('B4',2),('D5',2),('G5',2)], [('F#5',2),('E5',2),('D5',4)],
     [('E5',1),('D5',1),('C5',2),('A4',2),('F#4',2)], [('G4',6),('-',2)]]
AC = ['G', 'Em', 'C', 'G', 'G', 'D', 'Am', 'G']
B = [[('B5',4),('A5',2),('G5',2)], [('E5',4),('D5',4)], [('C5',2),('E5',2),('A5',3),('G5',1)], [('F#5',6),('-',2)],
     [('G5',3),('F#5',1),('E5',2),('D5',2)], [('C5',2),('E5',2),('G5',4)], [('A5',2),('G5',2),('F#5',2),('A5',2)], [('G5',6),('-',2)]]
BC = ['Em', 'C', 'Am', 'D', 'Em', 'C', 'D', 'G']
CH = {'G': ('G1', ['G3','B3','D4']), 'Em': ('E2', ['E3','G3','B3']), 'C': ('C2', ['C3','E3','G3']),
      'D': ('D2', ['D3','F#3','A3']), 'Am': ('A1', ['A2','C3','E3'])}

def sweeper_long(dur, shift=0):
    E = 60 / 100 / 2; BAR = 8 * E; tr = Track(dur)
    nb = int(dur // BAR); song = []; parts = [(A, AC, 'steeldrums'), (B, BC, 'ocarina'), (None, ['G', 'C', 'D', 'G'], None), (A, AC, 'steeldrums')]
    i = 0
    while len(song) < nb - 1:
        m, c, lead = parts[i % len(parts)]
        song += [(m[k] if m else None, c[k], lead) for k in range(len(c))]; i += 1
    song = song[:nb - 1] + [([('G5', 8)], 'G', 'steeldrums')]
    last = len(song) - 1
    for bi, (mel, ch, lead) in enumerate(song):
        t0 = bi * BAR; root, tri = CH[ch]; rf = freq(root, shift); fr = [freq(n, shift + 12) for n in tri]; fin = bi == last
        if fin:
            tr.add(inst('fretless', rf, 3.0, 88), t0, 0, .85)
            tr.add(chord('cleanguitar', fr, 3.0, 70, strum=.04), t0, .3, .6)
            tr.add(drum('congalo', 66), t0, -.2, .5)
        else:
            tr.add(inst('fretless', rf, 1.1, 90), t0, 0, .85)
            tr.add(inst('fretless', rf * 1.5, .9, 78), t0 + 4 * E, 0, .7)
            tr.add(inst('fretless', rf * 2 if bi % 2 else rf * 1.25, .4, 66), t0 + 7 * E, 0, .5)
            for k in (1, 3, 5, 7): tr.add(chord('cleanguitar', fr, .35, 62 if k % 4 == 1 else 56, strum=.012), t0 + k * E, .3, .45)
            for k, d in enumerate(['congalo', None, 'congahi', 'congahi', 'congalo', None, 'congahi', None]):
                if d: tr.add(drum(d, 62 if k in (0, 4) else 50), t0 + k * E, -.25, .45)
            for k in range(8): tr.add(drum('cabasa', 40 if k % 2 else 52), t0 + k * E, .2, .3)
        if mel:
            p = 0
            for note, ln in mel:
                if note != '-':
                    g = .62 if lead == 'steeldrums' else .58
                    tr.add(inst(lead, freq(note, shift), ln * E * .95 + (1.6 if fin else 0), 94 if p % 4 == 0 else 82), t0 + p * E, -.1, g)
                p += ln
        elif not fin:                                              # no melody: a little steel-drum answer
            for k, idx in enumerate([2, 1, 0, 1]): tr.add(inst('steeldrums', fr[idx] * 2, .35, 66), t0 + k * 2 * E + E, -.3, .4)
    return tr.buf

def sweep(length=3.0):
    n = int(length*SR); t = tt(n)
    env = np.minimum(t/.3, 1) * np.clip((length - t)/.4, 0, 1)
    s = band(rng.standard_normal(n), 700, 4000) * (.65 + .35*np.sin(2*np.pi*6*t)) * .16
    s += np.sin(2*np.pi*(95 + 8*np.sin(2*np.pi*.7*t))*t) * .035          # a soft little motor hum
    for k in range(int(length * 9)):                                      # confetti ticks
        a = int((k/9 + .03*np.sin(k*3.1) + .05) * SR); m = min(int(.02*SR), n - a)
        if m > 0: tk = tt(m); s[a:a+m] += np.sin(2*np.pi*(2600 + 400*np.sin(k))*tk) * np.exp(-tk/.004) * .05
    return s * env

def gulp():
    n = int(.5*SR); t = tt(n)
    f = 300 + 700 * (t/.5)**1.4
    return np.sin(2*np.pi*np.cumsum(f)/SR) * np.minimum(t/.02, 1) * np.exp(-t/.25) * .22

def backup():
    out = np.zeros(int(1.8*SR))
    for k in range(3):
        b = beep(1050); a = int(k*.55*SR); out[a:a+len(b)] += b * .7
    return out

NAMED.update({'sweep': sweep, 'gulp': gulp, 'backup': backup})
